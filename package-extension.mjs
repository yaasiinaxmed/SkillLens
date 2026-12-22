import { readFile, writeFile, readdir, cp } from "node:fs/promises";
import { zipSync, strToU8 } from "fflate";
const files = {};
for (const name of (
  await readdir("extension/dist", { recursive: true })
).sort()) {
  const key = name.replaceAll("\\", "/");
  if (
    /^(index\.html|manifest\.json|worker\.js|icon[0-9]+\.png|cal\.woff2|inter\.woff2|Cal-LICENSE|Inter-LICENSE|assets\/[a-zA-Z0-9_-]+\.(css|js))$/.test(
      key,
    )
  ) {
    files[key] = await readFile("extension/dist/" + name);
  }
}
const chromium = JSON.parse(files["manifest.json"]);
const portable = {
  manifest_version: 3,
  name: chromium.name,
  version: chromium.version,
  description: chromium.description,
  icons: chromium.icons,
  action: chromium.action,
  background: { scripts: ["worker.js"] },
  permissions: chromium.permissions.filter((p) => p !== "sidePanel"),
  optional_host_permissions: chromium.optional_host_permissions,
  content_security_policy: chromium.content_security_policy,
};
const firefox = {
  ...portable,
  sidebar_action: {
    default_panel: "index.html",
    default_title: "SkillLens",
    open_at_install: false,
  },
  browser_specific_settings: {
    gecko: {
      id: "skilllens@yaasiinaxmed.github.io",
      strict_min_version: "128.0",
    },
  },
};
for (const [name, manifest] of Object.entries({
  "SkillLens.zip": chromium,
  "SkillLens-Firefox.zip": firefox,
  "SkillLens-Safari.zip": portable,
})) {
  if (
    manifest.host_permissions ||
    manifest.permissions.some(
      (p) => !["activeTab", "sidePanel", "storage", "scripting"].includes(p),
    ) ||
    manifest.optional_host_permissions.join() !== "https://api.openai.com/*"
  )
    throw Error("Unexpected permissions");
  const zip = zipSync(
    { ...files, "manifest.json": strToU8(JSON.stringify(manifest, null, 2)) },
    { mtime: new Date(2000, 0, 1) },
  );
  await writeFile("release/" + name, zip);
  await writeFile("landing/public/" + name, zip);
  if (manifest === chromium) await writeFile(name, zip);
}
await cp("extension/dist", "dist", { recursive: true });
