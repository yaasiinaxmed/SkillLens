import type { Metadata } from "next";
import styles from "./privacy.module.css";

const title = "SkillLens Extension Privacy Policy";
const description =
  "Learn what SkillLens captures, how local storage works, what optional OpenAI analysis sends, and how to delete saved designs.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title,
    description,
    url: "/privacy",
    type: "website",
    siteName: "SkillLens",
  },
  twitter: { title, description, card: "summary" },
};

export default function PrivacyPolicy() {
  return (
    <>
      <nav aria-label="Privacy policy">
        <a className="brand" href="/">
          <img src="/icon.png" width="29" height="29" alt="" />
          SkillLens
        </a>
        <a className="btn light" href="/">
          Back to home
        </a>
      </nav>
      <main className={styles.policy}>
        <span className="tag">Browser extension</span>
        <h1>Privacy policy</h1>
        <p className={styles.date}>
          Last updated <time dateTime="2026-12-22">December 22, 2026</time>
        </p>
        <p className={styles.summary}>
          SkillLens turns a website or component into a design reference for
          your coding agent.{" "}
          <strong>Scanning, saving, and exporting work locally.</strong> If you
          choose AI analysis, the extension sends the preview image and design
          values to OpenAI.
        </p>

        <h2>What a capture includes</h2>
        <p>
          Clicking the SkillLens toolbar icon gives the extension temporary
          access to the active tab. When you choose <strong>Scan page</strong>{" "}
          or <strong>Pick element</strong>, SkillLens checks the tab’s URL,
          reads the page structure and computed styles, and captures the visible
          area. For a selected element, it crops the screenshot on your device.
        </p>
        <p>
          The capture includes the site hostname, selection type, viewport size,
          timing information, element measurements, colors, fonts, spacing, and
          screenshot. A page scan can measure elements below the fold. SkillLens
          does not record your browsing history or track activity across sites.
        </p>
        <p>
          <strong>Check the preview before sharing.</strong> A screenshot can
          include names, messages, account details, or other private information
          visible on the page. Avoid capturing confidential material.
        </p>

        <h2>Where your data stays</h2>
        <p>
          SkillLens keeps the current capture in memory. Choosing{" "}
          <strong>Save</strong> adds it, including any design notes, to local
          extension storage in your browser profile. SkillLens does not sync
          your library to a server. The extension has no account system,
          advertising, or analytics trackers.
        </p>
        <p>
          To delete a saved capture, open <strong>Library</strong> and select
          the trash icon beside it. Saved designs remain until deleted or the
          browser clears extension storage. Close the panel or capture window to
          clear the current view.
        </p>
        <p>
          Copying a skill or color puts it on your clipboard. Downloading a ZIP
          writes files to your device. Deleting a library item does not remove
          downloads, clipboard history, or copies you give to other tools.
          Manage those copies separately.
        </p>

        <h2>Optional OpenAI analysis</h2>
        <p>
          If you enter your own API key and select{" "}
          <strong>Analyze with OpenAI</strong>, SkillLens requests permission to
          connect to <code>api.openai.com</code>. It sends the preview image,
          design values, and instructions directly to OpenAI over HTTPS to
          generate design notes. Your key authenticates the request. The
          extension clears the key field when you start analysis and does not
          save the key in your library or exports.
        </p>
        <p>
          SkillLens requests <code>store: false</code> for the response. OpenAI
          may still retain data for abuse monitoring under its{" "}
          <a href="https://developers.openai.com/api/docs/guides/your-data/">
            API data controls
          </a>
          . Deleting a local capture does not delete information already sent to
          OpenAI. You can skip analysis entirely and still use capture and
          export.
        </p>

        <h2>Permissions and limited use</h2>
        <p>
          SkillLens uses <code>activeTab</code> and <code>scripting</code> to
          inspect the page you select, <code>storage</code> for your saved
          library, and <code>sidePanel</code> where supported to display the
          controls. Access to OpenAI is optional.
        </p>
        <p>
          SkillLens uses your data only to provide the design capture, library,
          export, and analysis features you choose. We do not sell user data,
          use it for advertising or credit decisions, or send captures to the
          developer. SkillLens’s use and transfer of information received from
          Google APIs adheres to the{" "}
          <a href="https://developer.chrome.com/docs/webstore/program-policies/limited-use">
            Chrome Web Store User Data Policy, including its Limited Use
            requirements
          </a>
          .
        </p>

        <h2>Questions and updates</h2>
        <p>
          We will post changes to this extension policy here and update the date
          above. For general privacy questions, contact the maintainers through{" "}
          <a href="https://github.com/yaasiinaxmed/SkillLens/issues/new">
            GitHub Issues
          </a>
          . Issues are public. Never include API keys, screenshots of private
          pages, or personal data. For a security vulnerability,{" "}
          <a href="https://github.com/yaasiinaxmed/SkillLens/security/advisories/new">
            submit a private report
          </a>
          .
        </p>
      </main>
    </>
  );
}
