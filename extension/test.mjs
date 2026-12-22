import { chromium } from "playwright";
import { mkdtemp, cp, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
import { unzipSync, strFromU8 } from "fflate";
const dir = await mkdtemp(join(tmpdir(), "lens-"));
await cp("dist", dir, { recursive: true });
// Simulate the toolbar's activeTab grant in a disposable test build only.
const path = join(dir, "manifest.json");
const manifest = JSON.parse(await readFile(path, "utf8"));
assert(!manifest.host_permissions);
assert.deepEqual(manifest.optional_host_permissions, [
  "https://api.openai.com/*",
]);
assert.deepEqual(manifest.permissions, [
  "sidePanel",
  "activeTab",
  "scripting",
  "storage",
]);
manifest.host_permissions = ["<all_urls>"];
await writeFile(path, JSON.stringify(manifest));
const ctx = await chromium.launchPersistentContext("", {
  channel: "chromium",
  executablePath: process.env.CHROMIUM,
  headless: true,
  args: ["--disable-extensions-except=" + dir, "--load-extension=" + dir],
});
try {
  ctx.setDefaultTimeout(6000);
  const worker =
    ctx.serviceWorkers()[0] || (await ctx.waitForEvent("serviceworker"));
  const panel = await ctx.newPage();
  panel.on("pageerror", console.error);
  await panel.goto(
    new URL(worker.url()).origin.replace(
      "null",
      "chrome-extension://" + new URL(worker.url()).hostname,
    ) + "/index.html",
  );
  const page = await ctx.newPage();
  await page.route("https://fixture.test/", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: '<body style="background:#123456;color:white"><h1 style="font: bold 44px Arial">Demo</h1><button style="width:140px;height:56px">Subscribe</button></body>',
    }),
  );
  await page.goto("https://fixture.test/");
  await page.bringToFront();
  const click = (name) =>
    panel.getByRole("button", { name, exact: true }).click();
  try {
    await click("Scan page");
    await panel.locator(".preview").waitFor();
    await click("Save");
    await click("Library (1)");
    await click("fixture.test · page");
    const [dl] = await Promise.all([
      panel.waitForEvent("download"),
      click("Download skill ZIP"),
    ]);
    const files = unzipSync(await readFile(await dl.path()));
    const prefix = "design-fixture-test-page/";
    assert.match(strFromU8(files[prefix + "SKILL.md"]), /44px/);
    assert.match(strFromU8(files[prefix + "tokens.json"]), /#123456/);
    assert(files[prefix + "references/viewport.png"].length > 100);
    await click("Pick element");
    await page.locator("html > div").waitFor({ state: "attached" });
    await page.locator("button").hover();
    await page.locator("button").click();
    await panel.locator("em").getByText("button").waitFor();
    assert.equal(
      await panel.locator(".preview").evaluate((el) => el.naturalWidth),
      140,
    );
    await click("Library (1)");
    await click("Delete saved design");
    await panel.getByText("Save a capture to reuse it here.").waitFor();
    const popupReady = ctx.waitForEvent("page");
    await worker.evaluate(async () => {
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });
      await chrome.windows.create({
        type: "popup",
        url: chrome.runtime.getURL("index.html?source=" + tab.windowId),
      });
    });
    const popup = await popupReady;
    await popup.getByRole("button", { name: "Scan page" }).click();
    await popup.locator(".preview").waitFor();
    await popup.close();
    console.log(
      "PASS standalone window, scan, ZIP, save/reopen/delete, picker and crop",
    );
  } catch (error) {
    console.log(await panel.locator("body").innerText());
    throw error;
  }
} finally {
  await ctx.close();
  await rm(dir, { recursive: true, force: true });
}
