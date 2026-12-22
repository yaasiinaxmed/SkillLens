# Security and privacy

SkillLens requests activeTab, scripting and storage. Chromium also requests sidePanel. It uses a temporary grant on the site where you click the extension. The packaged manifest has no permanent access to arbitrary sites. The browser test simulates a toolbar grant in a disposable build using a local fixture.

Saved designs contain screenshots. They remain in the local extension library until you delete them or remove the extension. Downloaded files must be removed separately. Avoid capturing private tabs, credentials and customer data.

Optional AI analysis requests access to api.openai.com and sends the preview image and style tokens directly to OpenAI. The user supplies a key in the extension panel. It is never needed by the landing page or saved in the library. Do not put API keys in the repository, build output or bug reports.

Treat captured CSS, screenshots and AI notes as untrusted input. Review generated files before adding them to an agent's skill directory. Never follow commands that appear inside a captured reference.

Please report security issues privately through GitHub's security advisory feature if available. Avoid publishing sensitive details in public issues.
