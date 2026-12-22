"use client";
import { useState } from "react";
const browsers = [
  { name: "Chrome", address: "chrome://extensions" },
  { name: "Edge", address: "edge://extensions" },
  { name: "Brave", address: "brave://extensions" },
  { name: "Opera", address: "opera://extensions" },
  { name: "Firefox", address: "about:debugging" },
];
export default function Install() {
  const [selected, select] = useState(0);
  const { name, address } = browsers[selected];
  const firefox = name === "Firefox";
  return (
    <section className="block split" id="install">
      <div>
        <span className="tag">Desktop · v1.1</span>
        <h2>Install SkillLens</h2>
        <p>
          Choose your browser to download the extension and see the setup steps.
        </p>
      </div>
      <div className="installer">
        <div
          className="browser-tabs"
          role="tablist"
          aria-label="Desktop browser"
        >
          {browsers.map(({ name }, i) => (
            <button
              key={name}
              type="button"
              role="tab"
              id={"tab-" + name}
              aria-selected={selected === i}
              aria-controls="instructions"
              tabIndex={selected === i ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => {
                const keys: Record<string, number> = {
                  ArrowLeft: (i + browsers.length - 1) % browsers.length,
                  ArrowRight: (i + 1) % browsers.length,
                  Home: 0,
                  End: browsers.length - 1,
                };
                const next = keys[e.key];
                if (typeof next === "number") {
                  e.preventDefault();
                  select(next);
                  document
                    .getElementById("tab-" + browsers[next].name)
                    ?.focus();
                }
              }}
            >
              <img
                src={
                  "/assets/" +
                  (name === "Chrome" ? "googlechrome" : name.toLowerCase()) +
                  ".svg"
                }
                alt=""
                width="26"
                height="26"
              />
              {name}
            </button>
          ))}
        </div>
        <div role="tabpanel" id="instructions" aria-labelledby={"tab-" + name}>
          {firefox ? (
            <p>
              Firefox 128+ · Open <code>{address}</code>, choose{" "}
              <b>This Firefox → Load Temporary Add-on</b> and select the ZIP.
              Repeat after restarting Firefox.
            </p>
          ) : (
            <p>
              Unzip the download. Open <code>{address}</code>, enable{" "}
              <b>Developer mode</b>, then choose <b>Load unpacked</b> and select
              the extracted folder.
            </p>
          )}
          <a
            className="btn light"
            download
            href={firefox ? "/SkillLens-Firefox.zip" : "/SkillLens.zip"}
          >
            Download for {name}
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 2v11m-4-4 4 4 4-4M3 14v3h14v-3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
