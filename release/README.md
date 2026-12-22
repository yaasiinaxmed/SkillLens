# SkillLens 1.1 for desktop browsers

Pick one package. These manual builds run locally without Node.js or a website.

| Browser | Download | Installation |
| --- | --- | --- |
| Chrome, Edge, Brave, Opera, Vivaldi and compatible Chromium browsers | [Chromium ZIP](https://raw.githubusercontent.com/yaasiinaxmed/SkillLens/main/release/SkillLens.zip) | Unzip to a permanent folder. In your browser’s extensions manager, enable Developer mode and select **Load unpacked**. Choose the folder containing `manifest.json`. |
| Firefox 128+ | [Firefox ZIP](https://raw.githubusercontent.com/yaasiinaxmed/SkillLens/main/release/SkillLens-Firefox.zip) | Open `about:debugging`, select **This Firefox → Load Temporary Add-on** and choose the ZIP. Repeat after restarting Firefox. |
| Safari on macOS with temporary extension support | [Safari ZIP](https://raw.githubusercontent.com/yaasiinaxmed/SkillLens/main/release/SkillLens-Safari.zip) | In Safari Settings, turn on developer features under Advanced. Go to **Developer → Add Temporary Extension** and select the ZIP. Reinstall after quitting Safari or after 24 hours. |

Pin SkillLens and click its toolbar icon on a regular website to grant access to that tab. Keep the original window open when using the separate capture window. If you switch sites, click the toolbar icon again. Optional AI analysis requires internet access and your own API key.

To update Chromium, replace the contents of the existing installation folder, then select **Reload** in the extensions manager. Firefox and Safari builds are unsigned previews for temporary testing. Mobile browsers are outside this release.

[Firefox installation guide](https://extensionworkshop.com/documentation/develop/temporary-installation-in-firefox/) · [Safari installation guide](https://developer.apple.com/documentation/safariservices/running-your-safari-web-extension)
