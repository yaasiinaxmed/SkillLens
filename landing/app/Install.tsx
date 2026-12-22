"use client";
import { useState } from "react";
const chromium = {
  Chrome: "chrome://extensions",
  Edge: "edge://extensions",
  Brave: "brave://extensions",
  Opera: "opera://extensions",
  Vivaldi: "vivaldi://extensions",
  "Other Chromium": "chrome://extensions",
};
export default function Install() {
  const [browser, choose] = useState("Chrome");
  const firefox = browser === "Firefox",
    safari = browser === "Safari";
  const file = firefox
    ? "SkillLens-Firefox.zip"
    : safari
      ? "SkillLens-Safari.zip"
      : "SkillLens.zip";
  return (
    <section className="block split" id="install">
      <div>
        <span className="tag">Desktop · v1.1</span>
        <h2>Install SkillLens</h2>
        <p>Choose a browser for the right download and setup steps.</p>
      </div>
      <div className="installer">
        <label htmlFor="browser">Desktop browser</label>
        <select
          id="browser"
          value={browser}
          onChange={(e) => choose(e.target.value)}
        >
          {[...Object.keys(chromium), "Firefox", "Safari"].map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <div aria-live="polite">
          {firefox ? (
            <p>
              Firefox 128+ · Temporary install. Open{" "}
              <code>about:debugging</code>, choose{" "}
              <b>This Firefox → Load Temporary Add-on</b> and select the ZIP.
              Reload it after restarting Firefox.
            </p>
          ) : safari ? (
            <p>
              macOS · Temporary install. In Safari, open{" "}
              <b>Settings → Developer → Add Temporary Extension</b> and select
              the ZIP. Safari removes it when you quit or after 24 hours.
            </p>
          ) : (
            <p>
              Unzip the download. Open{" "}
              <code>{chromium[browser as keyof typeof chromium]}</code>, enable{" "}
              <b>Developer mode</b>, then choose <b>Load unpacked</b> and select
              the extracted folder.
            </p>
          )}
          <a className="btn light" download href={"/" + file}>
            Download {firefox ? "Firefox" : safari ? "Safari" : "Chromium"} ZIP{" "}
            <svg>
              <use href="#arrow" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
