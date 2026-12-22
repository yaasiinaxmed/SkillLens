[![SkillLens — Turn any website into a design skill. The extension offers Scan page and Pick element.](landing/public/skilllens-cover.png)](https://skilllens.yasinahmed.xyz/)

<p align="center">
  <a href="https://github.com/yaasiinaxmed/SkillLens/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/yaasiinaxmed/SkillLens?style=flat-square&amp;color=6554c0" /></a>
  <a href="https://github.com/yaasiinaxmed/SkillLens/releases"><img alt="GitHub release downloads" src="https://img.shields.io/github/downloads/yaasiinaxmed/SkillLens/total?style=flat-square&amp;color=22865a" /></a>
  <a href="extension/README.md"><img alt="Manifest V3" src="https://img.shields.io/badge/Manifest-V3-343434?style=flat-square" /></a>
  <a href="extension/src"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&amp;logo=typescript&amp;logoColor=white" /></a>
  <a href="landing/app"><img alt="Next.js" src="https://img.shields.io/badge/Next.js-111111?style=flat-square&amp;logo=nextdotjs&amp;logoColor=white" /></a>
</p>

<p align="center">
  <a href="https://skilllens.yasinahmed.xyz/">Website</a> ·
  <a href="release/README.md">Installation guide</a> ·
  <a href="extension/README.md">Capture guide</a> ·
  <a href="SECURITY.md">Privacy &amp; security</a>
</p>

## What is SkillLens?

**SkillLens is a desktop browser extension that turns a website’s visual design into a reusable reference for AI coding agents.** Scan a page or pick one component, such as a navigation bar. SkillLens reads its styles and pairs the measurements with a screenshot so your agent can see how the design fits together.

Capture and export run locally. You can use both without an account or API key.

## Install the extension

| Browser | Download | Setup |
| --- | --- | --- |
| Chrome, Edge, Brave, Opera | [Download SkillLens.zip](https://github.com/yaasiinaxmed/SkillLens/releases/latest/download/SkillLens.zip) | Unzip the file, enable **Developer mode** in your extensions manager, then choose **Load unpacked**. |
| Firefox 128+ | [Download Firefox ZIP](https://github.com/yaasiinaxmed/SkillLens/releases/latest/download/SkillLens-Firefox.zip) | Open `about:debugging` → **This Firefox** → **Load Temporary Add-on**. Select the ZIP again after restarting Firefox. |

## From a website to your project

1. **Capture.** Open a website and click the SkillLens toolbar icon. Choose **Scan page** or **Pick element**. Press ↑ to select a parent element.
2. **Review.** Check the palette, typography, spacing, and screenshot. Save the capture in your local library if you want to revisit it.
3. **Export.** Choose **Copy skill** for Markdown alone or **Download skill ZIP** for the complete reference.
4. **Use it.** For Codex, extract the skill folder into `.agents/skills/` in your project. Start a new session and ask Codex to use the skill by name.

For example, after capturing a pricing section, try this prompt.

> Use the captured pricing section as a design reference. Apply its type scale, card spacing, and button styles to our three plans. Keep our copy and brand colors. Check that the cards stack cleanly on mobile.

### Inside the exported ZIP

| File | What your agent gets |
| --- | --- |
| `SKILL.md` | Design instructions and component measurements |
| `tokens.css` and `tokens.json` | Reusable colors, typography, spacing, and other style values |
| `references/elements.json` | Computed CSS and dimensions for sampled elements |
| `references/viewport.png` | The visible page or the visible portion of your selection |

Each capture records one viewport. To compare desktop and mobile layouts, capture the page at both widths.

## Run locally for development

Use Node.js 22.12+ and npm from the repository root.

```sh
npm ci
npm run dev
```

Visit http://127.0.0.1:3000 for the landing page. To install the extension, open `chrome://extensions`, enable Developer mode, choose **Load unpacked** and select the root `dist` directory. Click the SkillLens toolbar icon on a website to grant temporary access.

## Project layout

- **extension/** contains the Manifest V3 browser extension built with React, Vite and TypeScript. See the [capture guide](extension/README.md).
- **landing/** contains the Next.js App Router site and TypeScript components. Cal Sans and Inter are served locally with their licenses. Browser and tool icons are from Simple Icons and belong to their respective brands.
- **package-extension.mjs** packages the extension build for the landing page. Use the root scripts to generate the download before serving the site.

## Build and test

- `npm run extension` refreshes the unpacked build, the website downloads and both ZIPs under `release/`. Reload SkillLens in a desktop browser after rebuilding.
- `npm run build` packages the extension and builds the production site. Run `npm start` to serve it locally.
- `npx playwright install chromium` installs the test browser. Then run `npm test` to build both workspaces and test them in Chromium. Tests use a temporary extension profile and a local production server.
- `npm audit` checks locked dependencies against published advisories.

## Privacy

The extension keeps saved designs in local browser storage. AI notes are optional. Review the screenshot before sending it to OpenAI or sharing a ZIP. See [security and privacy](SECURITY.md).
