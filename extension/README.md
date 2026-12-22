# SkillLens

## Install in desktop Chrome
1. Open `chrome://extensions` and enable Developer mode.
2. Choose **Load unpacked** and select the **dist** folder in Documents/SkillLens. Keep this folder in place.
3. Pin SkillLens from the extensions menu. On a regular website click the toolbar icon to open the panel and grant temporary page access. Click the icon again when switching to another site.

## Capture and export
- **Scan page** samples the first 4,000 DOM elements, including rendered content below the fold. The reference PNG shows the current viewport only, up to 1600 pixels on its longest side.
- **Pick element** highlights a component. Press ↑ to expand to its parent, click to capture or Esc to cancel. The image is clipped to the visible area. Avoid interactive controls on pages that perform actions on pointer down.
- **Save** stores the current capture and any generated notes in the extension's local library. Save again after adding notes. Delete old captures if Chrome's storage quota fills.
- **Download skill ZIP** includes SKILL.md, tokens in CSS and JSON, measured examples and a screenshot. Review the contents before sharing. Unzip the skill folder into your project's .agents/skills/ directory for Codex. Start a new session and ask it to use the exported skill name with your own content. **Copy skill** copies Markdown only.

## Privacy and limits
Local extraction requires no account or API key. Optional **AI design notes** requests access to api.openai.com and sends the displayed screenshot and style tokens to OpenAI's Responses API (gpt-4.1-mini, store false) when you choose Analyze. API billing and provider retention policies apply. The key is not saved to the library. Never capture private information you would not want included in the output.

The scanner samples one viewport and theme. It does not inspect iframe or shadow DOM internals, infer hidden interaction states, download font files, or measure other breakpoints. Browser-internal pages are unsupported.

## Develop
Use Node 22.12+ and npm ci at the repository root. Run npm run build and reload the extension. For tests run npx playwright install chromium then npm test. Set CHROMIUM to a local Chrome for Testing executable to override the Playwright browser. Tests use a disposable build with expanded host permissions and a local fixture. They do not call OpenAI.
