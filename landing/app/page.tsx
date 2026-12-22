import Artwork from "./Artwork";
export default function Home() {
  return (
    <>
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <symbol id="lens" viewBox="0 0 32 32">
            <path
              d="M3 11V6a3 3 0 0 1 3-3h5m10 0h5a3 3 0 0 1 3 3v5m0 10v5a3 3 0 0 1-3 3h-5m-10 0H6a3 3 0 0 1-3-3v-5"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
            />
            <circle cx="16" cy="16" r="7.5" fill="currentColor" />
          </symbol>
          <symbol id="arrow" viewBox="0 0 16 16">
            <path
              d="M6 3l5 5-5 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </symbol>
        </defs>
      </svg>
      <nav>
        <a className="brand" href="#top">
          <svg>
            <use href="#lens" />
          </svg>
          SkillLens
        </a>
        <div className="links">
          <a href="#features">Features</a>
          <a href="#guide">How it works</a>
          <a href="#tools">Integrations</a>
          <a href="#faq">FAQ</a>
        </div>
        <a className="btn light" href="#install">
          Get extension{" "}
          <svg>
            <use href="#arrow" />
          </svg>
        </a>
      </nav>
      <main>
        <section className="hero">
          <div className="intro">
            <span className="tag">
              <img src="/assets/googlechrome.svg" alt="" />
              Chrome extension
            </span>
            <h1>
              Turn any website
              <br />
              into a design skill
            </h1>
            <p>
              Capture colors, typography, and layouts from a site you love. Give
              your AI coding agent a reusable design skill in seconds.
            </p>
            <div className="actions">
              <a className="btn light" href="#install">
                Get SkillLens{" "}
                <svg>
                  <use href="#arrow" />
                </svg>
              </a>
              <a className="btn" href="#guide">
                How it works{" "}
                <svg>
                  <use href="#arrow" />
                </svg>
              </a>
            </div>
            <ul>
              <li>Runs locally</li>
              <li>No account required</li>
              <li>Pick individual elements</li>
              <li>Export SKILL.md</li>
            </ul>
          </div>
          <Artwork />
        </section>
        <section id="tools">
          <p>Use your design skills with the tools you already love</p>
          <div className="logos">
            <span>
              <img src="/assets/claude.svg" alt="" />
              Claude Code
            </span>
            <span>
              <img src="/assets/cursor.svg" alt="" />
              Cursor
            </span>
            <span>
              <img src="/assets/githubcopilot.svg" alt="" />
              GitHub Copilot
            </span>
            <span>
              <img src="/assets/windsurf.svg" alt="" />
              Windsurf
            </span>
            <span>
              <img src="/assets/googlegemini.svg" alt="" />
              Gemini
            </span>
            <span>
              <img src="/assets/v0.svg" alt="v0" />
            </span>
          </div>
        </section>
        <section className="block" id="features">
          <span className="tag">Features</span>
          <h2>What’s inside a skill?</h2>
          <div className="grid">
            <article>
              <code>tokens.css</code>
              <h3>Design tokens</h3>
              <p>
                Bring the page’s colors, type scale, spacing, and corner radii
                into your own stylesheet.
              </p>
            </article>
            <article>
              <code>elements.json</code>
              <h3>Component details</h3>
              <p>
                Inspect measured styles for the navigation, headings, buttons,
                and other elements on the page.
              </p>
            </article>
            <article>
              <code>SKILL.md</code>
              <h3>Agent instructions</h3>
              <p>
                Give your agent a Markdown guide and a screenshot to compare
                against as it builds.
              </p>
            </article>
          </div>
        </section>
        <section className="block split" id="guide">
          <h2>How it works</h2>
          <div>
            <h3>01 &nbsp; Open a site you like</h3>
            <p>
              Click SkillLens in the Chrome toolbar to open the side panel on
              the current tab.
            </p>
            <h3>02 &nbsp; Choose what to capture</h3>
            <p>
              Scan the page or pick a single element. Press ↑ to expand the
              selection to its parent, then click to capture.
            </p>
            <h3>03 &nbsp; Give your agent the skill</h3>
            <p>
              Download and unzip the skill in your project, or paste the
              Markdown into your coding tool. Ask it to apply the style to your
              own content.
            </p>
          </div>
        </section>
        <section className="block split" id="faq">
          <h2>FAQ</h2>
          <div>
            <details>
              <summary>Do I need an API key?</summary>
              <p>
                No. Scanning and exporting run locally. Optional AI notes send
                the screenshot and tokens to OpenAI using your own API key. API
                charges may apply.
              </p>
            </details>
            <details>
              <summary>Does it capture the entire page?</summary>
              <p>
                The scanner samples up to 4,000 elements. The screenshot covers
                the visible area. Scan at different window sizes to study
                responsive changes.
              </p>
            </details>
            <details>
              <summary>How do I use a skill in Codex?</summary>
              <p>
                Place the unzipped skill folder in your project’s
                .agents/skills/ directory. Start a new session and ask Codex to
                use the skill by name.
              </p>
            </details>
          </div>
        </section>
        <section className="block" id="install">
          <span className="tag">Chrome · v1.0</span>
          <h2>Install SkillLens</h2>
          <p>
            Download and unzip the extension. Open
            <code>chrome://extensions</code>, enable Developer mode, then choose
            <b>Load unpacked</b> and select the unzipped folder.
          </p>
          <a className="btn light" download href="/SkillLens.zip">
            Download extension ZIP{" "}
            <svg>
              <use href="#arrow" />
            </svg>
          </a>
        </section>
      </main>
      <footer>
        <a className="brand" href="#top">
          <svg>
            <use href="#lens" />
          </svg>
          SkillLens
        </a>
        <a href="https://github.com/yaasiinaxmed/SkillLens">GitHub</a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
