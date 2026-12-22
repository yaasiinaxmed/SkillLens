import { api } from "./api";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Library,
  Scan,
  MousePointer2,
  Download,
  Copy,
  Sparkles,
  Trash2,
  ArrowLeft,
  Globe,
  Check,
  ChevronRight,
} from "lucide-react";
import { scan, type Capture } from "./scan";
import { skill, download, interpret } from "./skill";
import "./style.css";

async function capture(pick: boolean): Promise<Capture> {
  const source = new URLSearchParams(location.search).get("source");
  const windowFilter =
    source === null ? { currentWindow: true } : { windowId: Number(source) };
  const active = async () =>
    (await api.tabs.query({ active: true, ...windowFilter }))[0];
  const tab = await active();
  if (!tab?.url || !/^https?:/.test(tab.url))
    throw Error(
      "Open a website and click the SkillLens toolbar icon on that tab first.",
    );
  const [{ result, documentId }] = await api.scripting.executeScript({
    target: { tabId: tab.id! },
    func: scan,
    args: [pick],
  });
  if (!result) throw Error("Selection cancelled or unavailable.");
  if ((await active())?.id !== tab.id)
    throw Error("Tab changed. Capture again.");
  const img = new Image();
  img.src = await api.tabs.captureVisibleTab(tab.windowId, {
    format: "png",
  });
  await img.decode();
  if ((await active())?.id !== tab.id)
    throw Error("Tab changed. Capture again.");
  // A navigation can keep the same tab ID. Discard a capture from a different document.
  const [current] = await api.scripting.executeScript({
    target: { tabId: tab.id! },
    func: () => performance.timeOrigin,
  });
  if (
    current?.result !== result.started ||
    (documentId && current.documentId !== documentId)
  )
    throw Error("Page changed. Capture again.");
  const { width, height } = result.viewport;
  const { x, y, right, bottom } = result.crop || {
    x: 0,
    y: 0,
    right: width,
    bottom: height,
  };
  if (right <= x || bottom <= y) throw Error("Select a visible element.");
  const canvas = document.createElement("canvas"),
    scale = Math.min(img.width / width, 1600 / Math.max(right - x, bottom - y));
  canvas.width = Math.max(1, Math.round((right - x) * scale));
  canvas.height = Math.max(1, Math.round((bottom - y) * scale));
  canvas
    .getContext("2d")!
    .drawImage(
      img,
      (x * img.width) / width,
      (y * img.height) / height,
      ((right - x) * img.width) / width,
      ((bottom - y) * img.height) / height,
      0,
      0,
      canvas.width,
      canvas.height,
    );
  return {
    ...result,
    image: canvas.toDataURL(),
    notes: "",
    id: crypto.randomUUID(),
  };
}
function App() {
  const [c, set] = useState<Capture>(),
    [items, list] = useState<Capture[]>([]),
    [library, show] = useState(false),
    [busy, work] = useState(""),
    [error, warn] = useState(""),
    [key, change] = useState(""),
    [saved, msg] = useState("");
  useEffect(() => {
    api.storage.local
      .get("items")
      .then((v) => list((v.items as Capture[]) || []));
  }, []);
  async function run(label: string, action: () => Promise<void>) {
    work(label);
    warn("");
    msg("");
    try {
      await action();
    } catch (e) {
      warn(
        String(e).match(/Cannot access|permission to access/i)
          ? "Open a regular website and click the SkillLens toolbar icon on that tab to grant access."
          : String(e),
      );
    } finally {
      work("");
    }
  }
  function start(pick: boolean) {
    run(
      pick
        ? "Hover and click to select. ↑ selects a parent. Esc cancels."
        : "Reading page styles…",
      async () => {
        set(await capture(pick));
        if (location.search.includes("source=")) {
          const win = await api.windows.getCurrent();
          if (win.id !== undefined)
            await api.windows.update(win.id, { focused: true }).catch(() => {});
        }
        show(false);
      },
    );
  }
  async function persist(next: Capture[]) {
    await api.storage.local.set({ items: next });
    list(next);
  }
  const palette = [
    ...new Set([
      ...(c?.tokens.background || []),
      ...(c?.tokens.text || []),
      ...(c?.tokens.border || []),
    ]),
  ].slice(0, 8);
  return (
    <>
      <header>
        <b>
          <img src="/icon48.png" alt="" width="30" height="30" />
          SkillLens
        </b>
        <button
          disabled={!!busy}
          onClick={() => {
            show(!library);
            warn("");
            msg("");
          }}
        >
          {library ? (
            <>
              <ArrowLeft />
              Capture
            </>
          ) : (
            <>
              <Library />
              Library ({items.length})
            </>
          )}
        </button>
      </header>
      <main>
        <fieldset disabled={!!busy}>
          {library ? (
            <>
              <h1>Saved designs</h1>
              {!items.length && <p>Save a capture to reuse it here.</p>}
              {items.map((item) => (
                <div className="row" key={item.id}>
                  <button
                    className="item"
                    onClick={() => {
                      set(item);
                      show(false);
                      warn("");
                      msg("");
                    }}
                  >
                    <img src={item.image} />
                    {item.host} · {item.scope}
                  </button>
                  <button
                    aria-label="Delete saved design"
                    onClick={() =>
                      run("Removing…", () =>
                        persist(items.filter((i) => i.id !== item.id)),
                      )
                    }
                  >
                    <Trash2 />
                  </button>
                </div>
              ))}
            </>
          ) : (
            <>
              {!c && (
                <>
                  <div className="art">
                    <div className="sheet">
                      <i />
                      <i />
                      <i />
                      <strong>Aa</strong>
                      <span />
                      <span />
                    </div>
                    <Scan />
                  </div>
                  <h1>Capture a design</h1>
                  <p>
                    Turn the current page or one component into a reusable skill
                    for your coding agent.
                  </p>
                </>
              )}
              <div className="row">
                <button className="primary" onClick={() => start(false)}>
                  <Scan />
                  Scan page
                </button>
                <button onClick={() => start(true)}>
                  <MousePointer2 />
                  Pick element
                </button>
              </div>
              {!c && (
                <small>
                  Click the extension icon on the page first. Captures stay
                  local unless you choose AI analysis.
                </small>
              )}
              {c && (
                <>
                  <h2>
                    <Globe />
                    {c.host} <em>{c.scope}</em>
                  </h2>
                  <img
                    className="preview"
                    src={c.image}
                    alt="Visible capture"
                  />
                  <small>
                    {c.total} elements · {c.viewport.width} ×{" "}
                    {c.viewport.height} viewport
                  </small>
                  <h3>Palette</h3>
                  <div className="palette">
                    {palette.map((color) => (
                      <button
                        key={color}
                        title={color}
                        style={{ background: color }}
                        onClick={() =>
                          run("Copying…", async () => {
                            await navigator.clipboard.writeText(color);
                            msg("Copied " + color);
                          })
                        }
                      />
                    ))}
                  </div>
                  <h3>Typography</h3>
                  <div className="font">
                    {c.tokens.font?.slice(0, 3).map((f) => (
                      <div key={f}>{f.split(",")[0]}</div>
                    ))}
                    <small>
                      {c.tokens.size?.slice(0, 6).join(" · ") ||
                        "No visible text"}
                    </small>
                  </div>
                  <details>
                    <summary>
                      <ChevronRight />
                      Measured styles
                    </summary>
                    {Object.entries(c.tokens).map(([k, v]) => (
                      <p key={k}>
                        <b>{k}</b> {v.join(" · ")}
                      </p>
                    ))}
                  </details>
                  <details>
                    <summary>
                      <Sparkles />
                      AI design notes {c.notes && <Check />}
                    </summary>
                    <p>
                      Send this screenshot and tokens to OpenAI using your own
                      API key. Charges may apply. Check the image for private
                      data first. The key stays in memory.
                    </p>
                    <input
                      type="password"
                      autoComplete="off"
                      placeholder="OpenAI API key"
                      value={key}
                      onChange={(e) => change(e.target.value)}
                    />
                    <button
                      disabled={!key.trim()}
                      onClick={() =>
                        run("Analyzing…", async () => {
                          change("");
                          const notes = await interpret(c, key.trim());
                          set({ ...c, notes });
                        })
                      }
                    >
                      Analyze with OpenAI
                    </button>
                    <p>{c.notes}</p>
                  </details>
                  <details>
                    <summary>
                      <ChevronRight />
                      Preview SKILL.md
                    </summary>
                    <pre>{skill(c)}</pre>
                  </details>
                  <button className="primary wide" onClick={() => download(c)}>
                    <Download />
                    Download skill ZIP
                  </button>
                  <div className="row">
                    <button
                      onClick={() =>
                        run("Copying…", async () => {
                          await navigator.clipboard.writeText(skill(c));
                          msg("Copied SKILL.md");
                        })
                      }
                    >
                      <Copy />
                      Copy skill
                    </button>
                    <button
                      onClick={() =>
                        run("Saving…", async () => {
                          await persist([
                            c,
                            ...items.filter((i) => i.id !== c.id),
                          ]);
                          msg("Saved locally");
                        })
                      }
                    >
                      <Library />
                      Save
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </fieldset>
        {(busy || error || saved) && (
          <aside role="status">{busy || error || saved}</aside>
        )}
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
