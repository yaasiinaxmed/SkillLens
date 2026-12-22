// Serialized into the active tab. Keep helpers inside this function.
export async function scan(pick: boolean) {
  const root = pick
    ? await new Promise<HTMLElement>((resolve, reject) => {
        const box = document.createElement("div");
        box.style.cssText =
          "position:fixed;pointer-events:none;z-index:2147483647;outline:2px solid #6c45ff;background:#8352ff22;";
        document.documentElement.append(box);
        let target: HTMLElement | null = null;
        function move(e: PointerEvent) {
          target =
            e.target instanceof Element
              ? e.target.closest<HTMLElement>(
                  "section,article,main,header,footer,nav,button,a,div,li,form,h1,h2,p,img",
                ) || (e.target as HTMLElement)
              : null;
          highlight();
        }
        function highlight() {
          if (!target) return;
          const r = target.getBoundingClientRect();
          Object.assign(box.style, {
            top: r.top + "px",
            left: r.left + "px",
            width: r.width + "px",
            height: r.height + "px",
          });
        }
        function finish(e?: Event) {
          e?.preventDefault();
          e?.stopImmediatePropagation();
          window.removeEventListener("pointermove", move, true);
          window.removeEventListener("click", finish, true);
          window.removeEventListener("keydown", key, true);
          clearTimeout(timer);
          box.remove();
          if (e?.type === "click" && target) resolve(target);
          else reject(Error("Selection cancelled"));
        }
        function key(e: KeyboardEvent) {
          if (e.key === "Escape") finish(e);
          if (e.key === "ArrowUp" && target?.parentElement) {
            e.preventDefault();
            target = target.parentElement;
            highlight();
          }
        }
        const timer = setTimeout(finish, 60000);
        window.addEventListener("pointermove", move, true);
        window.addEventListener("click", finish, true);
        window.addEventListener("keydown", key, true);
      })
    : document.body;
  if (!root) throw Error("No selection");
  await new Promise((r) =>
    requestAnimationFrame(() => requestAnimationFrame(r)),
  );
  const bounds = root.getBoundingClientRect();
  const counts: Record<string, Map<string, number>> = {};
  function add(k: string, v: string) {
    if (
      !v ||
      ["none", "normal", "auto", "0px", "0s", "rgba(0, 0, 0, 0)"].includes(v)
    )
      return;
    v = v.replace(
      /^rgb\((\d+), (\d+), (\d+)\)$/,
      (_, r, g, b) =>
        "#" +
        [r, g, b].map((n) => Number(n).toString(16).padStart(2, "0")).join(""),
    );
    const m = (counts[k] ??= new Map());
    m.set(v, (m.get(v) || 0) + 1);
  }
  const examples: Record<string, unknown>[] = [];
  const seen = new Set<string>();
  let total = 0;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
  let node: Node | null = root;
  for (let i = 0; node && i < 4000; i++, node = walker.nextNode()) {
    const el = node as Element,
      r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const s = getComputedStyle(el);
    if (s.visibility === "hidden" || s.opacity === "0") continue;
    total++;
    const hasText = [...el.childNodes].some(
      (n) => n.nodeType === 3 && n.textContent?.trim(),
    );
    add("background", s.backgroundColor);
    if (hasText) {
      add("text", s.color);
      // Font names are arbitrary page-controlled strings. Keep only short family names in exported instructions.
      const fonts = s.fontFamily
        .split(",")
        .slice(0, 6)
        .map((f) => f.trim())
        .filter((f) => /^[a-zA-Z0-9 _"'-]{1,48}$/.test(f));
      add("font", fonts.join(", "));
      add("size", s.fontSize);
      add("weight", s.fontWeight);
      add("lineHeight", s.lineHeight);
    }
    if (s.borderTopWidth !== "0px") add("border", s.borderTopColor);
    for (const v of [
      s.paddingTop,
      s.paddingLeft,
      s.paddingRight,
      s.paddingBottom,
      s.marginTop,
      s.marginBottom,
      s.columnGap,
      s.rowGap,
    ])
      add("space", v);
    add("radius", s.borderRadius);
    add("shadow", s.boxShadow);
    add("transition", s.transitionDuration);
    const role = el === root ? "root" : el.localName;
    if (
      role !== "root" &&
      !el.matches(
        "h1,h2,h3,p,a,button,input,nav,header,footer,article,section,main,img,[role=button]",
      ) &&
      !["flex", "grid"].includes(s.display) &&
      s.transform === "none"
    )
      continue;
    const id = [
      role,
      s.fontSize,
      s.backgroundColor,
      s.display,
      s.transform,
    ].join();
    if (seen.has(id) || examples.length >= 75) continue;
    seen.add(id);
    examples.push({
      role,
      width: Math.round(r.width),
      height: Math.round(r.height),
      ...Object.fromEntries(
        [
          "display",
          "max-width",
          "grid-template-columns",
          "flex-direction",
          "align-items",
          "justify-content",
          "gap",
          "margin",
          "padding",
          "background-color",
          "color",
          "font-family",
          "font-size",
          "line-height",
          "font-weight",
          "letter-spacing",
          "border",
          "border-radius",
          "box-shadow",
          "transform",
          "transition",
        ]
          .map((k) => [k, s.getPropertyValue(k)])
          .filter(
            ([, v]) => v && v !== "none" && v !== "normal" && v !== "0px",
          ),
      ),
    });
  }
  const tokens = Object.fromEntries(
    Object.entries(counts).map(([k, m]) => [
      k,
      [...m]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 16)
        .map(([v]) => v),
    ]),
  );
  return {
    started: performance.timeOrigin,
    host: location.hostname,
    scope: pick ? root.localName : "page",
    total,
    tokens,
    examples,
    viewport: { width: innerWidth, height: innerHeight },
    crop: pick
      ? {
          x: Math.max(0, bounds.left),
          y: Math.max(0, bounds.top),
          right: Math.min(innerWidth, bounds.right),
          bottom: Math.min(innerHeight, bounds.bottom),
        }
      : null,
  };
}
export type Capture = Awaited<ReturnType<typeof scan>> & {
  image: string;
  id: string;
  notes: string;
};
