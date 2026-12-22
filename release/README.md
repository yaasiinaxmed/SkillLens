# SkillLens 1.1 for desktop browsers

Pick one package. These manual builds run locally without Node.js or a website.

| Browser | Download | Installation |
| --- | --- | --- |
| Chrome, Edge, Brave and Opera | [Extension ZIP](https://raw.githubusercontent.com/yaasiinaxmed/SkillLens/main/release/SkillLens.zip) | Unzip to a permanent folder. In your browser’s extensions manager, enable Developer mode and select **Load unpacked**. Choose the folder containing `manifest.json`. |
| Firefox 128+ | [Firefox ZIP](https://raw.githubusercontent.com/yaasiinaxmed/SkillLens/main/release/SkillLens-Firefox.zip) | Open `about:debugging`, select **This Firefox → Load Temporary Add-on** and choose the ZIP. Repeat after restarting Firefox. |

Pin SkillLens and click its toolbar icon on a regular website to grant access to that tab. Keep the original window open when using the separate capture window. If you switch sites, click the toolbar icon again. Optional AI analysis requires internet access and your own API key.

To update an unpacked install, replace the contents of the existing installation folder, then select **Reload** in the extensions manager. The Firefox build is an unsigned preview for temporary testing. Mobile browsers are outside this release.

[Firefox installation guide](https://extensionworkshop.com/documentation/develop/temporary-installation-in-firefox/)
