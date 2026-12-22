# SkillLens

Capture a website or a single component in a desktop browser and export a design reference for an AI coding agent. The ZIP contains a Markdown skill, CSS variables, JSON measurements and a viewport image.

## Install SkillLens

[Chromium ZIP](https://raw.githubusercontent.com/yaasiinaxmed/SkillLens/main/release/SkillLens.zip) · [Firefox ZIP](https://raw.githubusercontent.com/yaasiinaxmed/SkillLens/main/release/SkillLens-Firefox.zip) · [Safari ZIP](https://raw.githubusercontent.com/yaasiinaxmed/SkillLens/main/release/SkillLens-Safari.zip)

Follow the [browser installation guide](release/README.md). Chrome, Edge, Brave, Opera and Vivaldi use the Chromium package. Firefox and Safari on macOS use separate temporary builds.

## Run locally for development

Use Node.js 22.12+ and npm from the repository root.

```sh
npm ci
npm run dev
```

Visit http://127.0.0.1:3000 for the landing page. To install the extension, open `chrome://extensions`, enable Developer mode, choose **Load unpacked** and select the root `dist` directory. Click the SkillLens toolbar icon on a website to grant temporary access.

## Project layout

- **extension/** contains the Manifest V3 browser extension built with React, Vite and TypeScript. See the [capture guide](extension/README.md).
- **landing/** contains the Next.js App Router site and TypeScript components. Cal Sans and Inter are served locally with their licenses. Tool icons are from Simple Icons and belong to their respective brands.
- **package-extension.mjs** packages the extension build for the landing page. Use the root scripts to generate the download before serving the site.

## Build and test

- `npm run extension` refreshes the unpacked build, the website downloads and all three ZIPs under `release/`. Reload SkillLens in a desktop browser after rebuilding.
- `npm run build` packages the extension and builds the production site. Run `npm start` to serve it locally.
- `npx playwright install chromium` installs the test browser. Then run `npm test` to build both workspaces and test them in Chromium. Tests use a temporary extension profile and a local production server.
- `npm audit` checks locked dependencies against published advisories.

## Privacy

The extension keeps saved designs in local browser storage. AI notes are optional. Review the screenshot before sending it to OpenAI or sharing a ZIP. See [security and privacy](SECURITY.md).
