import { chromium } from "playwright";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
const server = spawn(
  process.execPath,
  [
    createRequire(import.meta.url).resolve("next/dist/bin/next"),
    "start",
    "-H",
    "127.0.0.1",
    "-p",
    "0",
  ],
  { stdio: ["ignore", "pipe", "inherit"] },
);
try {
  const url = await new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(Error("Next startup timeout")),
      15000,
    );
    server.stdout.on("data", (chunk) => {
      const match = String(chunk).match(/http:\/\/127\.0\.0\.1:\d+/);
      if (match) {
        clearTimeout(timer);
        resolve(match[0]);
      }
    });
  });
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM,
  });
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(4000);
  page.on("pageerror", console.error);
  for (const width of [1440, 1294, 1024, 820, 801, 800, 390, 320]) {
    await page.setViewportSize({ width, height: 921 });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    console.log(
      width,
      await page.evaluate(() => [
        document.body.scrollWidth,
        document.querySelector("h1").offsetHeight,
      ]),
    );
    assert(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          [...document.links].every(
            (l) => !l.hash || document.querySelector(l.hash),
          ),
      ),
    );
    await page.waitForFunction(
      () =>
        document
          .querySelector("canvas")
          ?.getContext("2d")
          .getImageData(10, 10, 1, 1).data[3] === 255,
    );
    assert(await page.evaluate(() => document.fonts.check("24px Cal")));
    const nav = page.getByRole("navigation");
    const menu = nav.getByRole("button", { name: "Navigation menu" });
    assert.equal(await menu.isVisible(), width <= 800);
    const bounds = await nav.boundingBox();
    assert.equal(bounds.height, 64);
    assert.equal(bounds.y, 10);
    assert.equal(
      bounds.width,
      Math.min(1246, width - (width <= 800 ? 24 : 48)),
    );
    assert(await nav.evaluate((el) => el.scrollWidth <= el.clientWidth));
    if (width <= 800) {
      await menu.focus();
      await page.keyboard.press("Enter");
      await page.keyboard.press("Tab");
      assert(
        await nav
          .locator('a[href="#features"]')
          .evaluate((el) => el === document.activeElement),
      );
      await page.keyboard.press("Escape");
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
      assert(await menu.evaluate((el) => el === document.activeElement));
      await menu.click();
    }
    await nav.locator('a[href="#tools"]').click();
    await page.waitForFunction(() => window.scrollY > 0);
    assert.deepEqual(await nav.boundingBox(), bounds);
    assert(
      (await page.locator("#tools").boundingBox()).y >=
        bounds.y + bounds.height,
    );
    if (width <= 800)
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
    await nav.locator('a[href="#install"]').click();
    assert(
      (await page.locator("#install h2").boundingBox()).y >=
        bounds.y + bounds.height,
    );
    await nav.locator(".brand").click();
    await page.waitForFunction(() => window.scrollY === 0);
  }
  await page.locator("summary").first().click();
  assert((await page.locator("details").first().getAttribute("open")) !== null);
  console.log("faq passed");
  for (const [browserName, file] of [
    ["Chrome", "SkillLens.zip"],
    ["Edge", "SkillLens.zip"],
    ["Brave", "SkillLens.zip"],
    ["Firefox", "SkillLens-Firefox.zip"],
    ["Opera", "SkillLens.zip"],
  ]) {
    const tab = page.getByRole("tab", { name: browserName });
    await tab.click();
    assert.equal(await tab.getAttribute("aria-selected"), "true");
    assert.equal(await page.getByRole("tab").count(), 5);
    assert(
      await tab
        .locator("img")
        .evaluate(
          (img) =>
            img.naturalWidth > 0 &&
            getComputedStyle(img).filter ===
              getComputedStyle(document.querySelector(".logos img")).filter,
        ),
    );
    await page
      .getByRole("link", { name: "Download for " + browserName })
      .waitFor();
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.locator('[download][href="/' + file + '"]').waitFor();
    const [dl] = await Promise.all([
      page.waitForEvent("download"),
      page.locator("[download]").click(),
    ]);
    assert.equal(dl.suggestedFilename(), file);
    assert.deepEqual(
      await readFile(await dl.path()),
      await readFile("../release/" + file),
    );
  }
  assert(await page.locator('link[rel="icon"]').count());
  const imageUrl = "https://skilllens.yasinahmed.xyz/skilllens-cover.png";
  for (const selector of [
    'meta[property="og:image"]',
    'meta[name="twitter:image"]',
  ]) {
    assert.equal(
      await page.locator(selector).getAttribute("content"),
      imageUrl,
    );
  }
  assert.equal(
    await page.locator('meta[name="twitter:card"]').getAttribute("content"),
    "summary_large_image",
  );
  const cover = await fetch(new URL("/skilllens-cover.png", url));
  assert.equal(cover.headers.get("content-type"), "image/png");
  assert.deepEqual(
    Buffer.from(await cover.arrayBuffer()),
    await readFile("public/skilllens-cover.png"),
  );
  const res = await fetch(url);
  assert.equal(res.headers.get("x-frame-options"), "DENY");
  assert(!res.headers.has("x-powered-by"));
  console.log("PASS Next.js, artwork, headers and matching extension download");
  await page.getByRole("link", { name: "Privacy Policy" }).click();
  await page.waitForURL(new URL("/privacy", url).href);
  assert.equal(await page.title(), "SkillLens Extension Privacy Policy");
  assert.equal(
    await page.locator('link[rel="canonical"]').getAttribute("href"),
    "https://skilllens.yasinahmed.xyz/privacy",
  );
  assert.match(await page.locator("main").innerText(), /Analyze with OpenAI/);
  for (const width of [320, 390, 1294]) {
    await page.setViewportSize({ width, height: 921 });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  await page.getByRole("link", { name: "Back to home" }).click();
  await page.waitForURL(new URL("/", url).href);
  console.log(
    "PASS public privacy policy, canonical URL, layout and navigation",
  );
  await browser.close();
} finally {
  server.kill();
}
