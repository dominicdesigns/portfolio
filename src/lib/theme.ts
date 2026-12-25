/* Light / dark theme.
   A first visit follows the device setting; every manual pick is saved ("site-theme")
   and wins on later visits. The <head> script applies it before first paint so there is no flash. */

export type Mode = "light" | "dark";

export const THEME_KEY = "site-theme";

export const themeInitScript = `(function(){try{var s=localStorage.getItem("${THEME_KEY}");var m=s==="light"||s==="dark"?s:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=m}catch(e){document.documentElement.dataset.theme="light"}})();`;

function saved(): Mode | null {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

export function currentMode(): Mode {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

const listeners = new Set<(m: Mode) => void>();

function apply(m: Mode) {
  document.documentElement.dataset.theme = m;
  listeners.forEach((fn) => fn(m));
}

export function subscribe(fn: (m: Mode) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/* follow the device while the visitor has not picked one */
export function watchSystem() {
  const mq = matchMedia("(prefers-color-scheme: dark)");
  const onChange = () => {
    if (!saved()) apply(mq.matches ? "dark" : "light");
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_KEY) {
      const s = saved();
      if (s) apply(s);
    }
  };
  // Home comes back from the browser's memory: pick up a theme change made on the case study
  const onShow = (e: PageTransitionEvent) => {
    const m = saved() ?? (mq.matches ? "dark" : "light");
    if (e.persisted && m !== currentMode()) apply(m);
  };
  mq.addEventListener("change", onChange);
  addEventListener("storage", onStorage);
  addEventListener("pageshow", onShow);
  return () => {
    mq.removeEventListener("change", onChange);
    removeEventListener("storage", onStorage);
    removeEventListener("pageshow", onShow);
  };
}

let busy = false;
let pending: Mode | null = null;
let hits: number[] = [];

/* switch with the circular reveal from (x, y); rapid repeat clicks switch instantly */
export function setMode(m: Mode, origin?: { x: number; y: number }) {
  if (busy) {
    pending = m;
    return;
  }
  if (m === currentMode()) return;
  try {
    localStorage.setItem(THEME_KEY, m);
  } catch {}

  const now = Date.now();
  hits = hits.filter((t) => now - t < 4000);
  hits.push(now);

  const h = document.documentElement;
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => {
      ready: Promise<void>;
      finished: Promise<void>;
      skipTransition: () => void;
    };
  };
  if (
    hits.length > 3 ||
    document.hidden ||
    !doc.startViewTransition ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    apply(m);
    return;
  }

  const W = innerWidth;
  const H = innerHeight;
  const x = origin?.x ?? W / 2;
  const y = origin?.y ?? 0;
  const R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y));
  const D = Math.ceil((R * 2) / 0.9) + 4;
  const dur = Math.round(Math.min(900, Math.max(650, R * 0.6)));
  h.style.setProperty("--st-d", dur + "ms");
  h.setAttribute("data-theme-anim", m);
  busy = true;

  let ended = false;
  const end = () => {
    if (ended) return;
    ended = true;
    h.removeAttribute("data-theme-anim");
    if (currentMode() !== m) apply(m);
    busy = false;
    const p = pending;
    pending = null;
    if (p && p !== currentMode()) setMode(p, origin);
  };

  let tr;
  try {
    tr = doc.startViewTransition(() => apply(m));
  } catch {
    apply(m);
    end();
    return;
  }
  const size = `${D}px ${D}px`;
  // the same growing circle, in the coordinates of a layer that starts at (ox, oy)
  const reveal = (pseudoElement: string, ox = 0, oy = 0) => {
    const from = `${x - ox}px ${y - oy}px`;
    const to = `${x - ox - D / 2}px ${y - oy - D / 2}px`;
    h.animate(
      {
        maskSize: ["0px 0px", size],
        maskPosition: [from, to],
        WebkitMaskSize: ["0px 0px", size],
        WebkitMaskPosition: [from, to],
      } as PropertyIndexedKeyframes,
      { duration: dur, easing: "cubic-bezier(.65,.05,.2,1)", fill: "both", pseudoElement },
    );
  };
  // the 3D room has its own layer (hero.css): reveal it with the page, not ahead of it
  const room = document.querySelector<HTMLElement>(".fc-root .scene canvas");
  const roomBox = room?.getBoundingClientRect();
  tr.ready
    .then(() => {
      reveal("::view-transition-new(root)");
      if (roomBox && getComputedStyle(room!).viewTransitionName === "fc-room")
        reveal("::view-transition-new(fc-room)", roomBox.left, roomBox.top);
    })
    .catch(() => {});
  tr.finished.then(end, end);
  setTimeout(() => {
    try {
      tr.skipTransition();
    } catch {}
    end();
  }, 2500);
}
