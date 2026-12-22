import { readFile, writeFile, readdir, cp } from "node:fs/promises";
import { zipSync } from "fflate";
const files = {};
for (const name of await readdir("extension/dist", { recursive: true })) {
  if (
    /^(index\.html|manifest\.json|worker\.js|assets\/[a-zA-Z0-9_-]+\.(css|js))$/.test(
      name,
    )
  ) {
    files[name] = await readFile("extension/dist/" + name);
  }
}
const manifest = JSON.parse(files["manifest.json"]);
if (manifest.host_permissions || manifest.permissions.includes("<all_urls>"))
  throw Error("Unexpected broad permissions");
const zip = zipSync(files);
await writeFile("landing/public/SkillLens.zip", zip);
await writeFile("SkillLens.zip", zip);
await cp("extension/dist", "dist", { recursive: true });
