/* Turning the page between Home (or Work) and a case study. The case study slides in from the right over Home,
   as one solid page; Back slides it off again. The browser animates pictures of the two pages (a view transition),
   so it stays off the main thread; browsers without that simply show the new page.
   Pages change in place, never as a full page load: Next.js keeps Home mounted in the background, so its
   3D room (components/hero/Hero) is still there and running when the visitor comes back.
   components/PageSwipe drives this. */

export const CASE_PATHS = ["/contovista", "/lisk", "/aiaibot", "/unexpected-italy"];

export type SwipeDir = "back" | "forward";

type Turn = { ready: Promise<void>; finished: Promise<void> };
/** the page turn on screen right now, and when it started moving */
let turning: { t: Turn; since: number } | null = null;

type Going = { dir: SwipeDir; arrived: () => void };
let going: Going | null = null;

/** the direction of a swipe whose page has not arrived yet */
export const pendingSwipe = () => going?.dir ?? null;

/* The case studies' pages are fetched in the background when the site opens (components/PageSwipe), each in two parts.
   Counts the parts that have arrived. */
const parts: Record<string, number> = {};
if (typeof PerformanceObserver !== "undefined" && typeof window !== "undefined") {
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        const u = new URL(e.name);
        if (u.searchParams.has("_rsc") && CASE_PATHS.includes(u.pathname)) parts[u.pathname] = (parts[u.pathname] ?? 0) + 1;
      }
    }).observe({ type: "resource", buffered: true });
  } catch {}
}

/** Resolves once a case study has been fetched, so a click in the first moments of a visit doesn't freeze the page
    while it waits: the page stays alive and turns when the next one is there. Waits 2.5s at most. */
export async function pageFetched(path: string) {
  const t0 = performance.now();
  while ((parts[path] ?? 0) < 2 && performance.now() - t0 < 2500) await new Promise((r) => setTimeout(r, 40));
}

/** Has every picture that is already there drawn together with its page. An iPhone throws unpacked pictures away when
    a page is put aside, and would otherwise unpack them again a moment after the page is back: they blink in. */
export function steadyImages() {
  document.querySelectorAll<HTMLImageElement>("#page-root img").forEach((i) => {
    if (i.complete && i.naturalWidth && i.decoding !== "sync") i.decoding = "sync";
  });
}

/** Swipes to another page; `go` starts the navigation. Both pages are on screen
    together, one lying on the other (globals.css, [data-swipe]), so there is never an empty moment between. */
export function swipeTo(dir: SwipeDir, go: () => void) {
  if (going) return;
  const doc = document as Document & {
    startViewTransition?: (cb: () => Promise<void>) => Turn;
  };
  const root = document.documentElement;
  const plain = !doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let done = () => {};
  const mine: Going = {
    dir,
    arrived: () => {
      if (going === mine) going = null;
      done();
    },
  };
  going = mine;
  steadyImages();
  // never hold the screen for a page that is slow to arrive
  setTimeout(mine.arrived, 1500);
  if (plain) return go();
  root.dataset.swipe = dir;
  // the content comes in with the slide, not with its own entrance (Case.module.css); stays set, as removing it would play that
  root.dataset.turned = "";
  const t = doc.startViewTransition!(
    () =>
      new Promise<void>((resolve) => {
        done = () => {
          done = () => {}; // once: the safety timer above calls this again
          // the arriving case study's content moves as layers of its own (globals.css, [data-landing])
          if (dir === "forward") root.dataset.landing = "";
          resolve();
        };
        go();
      }),
  );
  t.ready.then(
    () => (turning = { t, since: performance.now() }),
    () => {},
  );
  t.finished.catch(() => {}).then(() => {
    if (turning?.t === t) turning = null;
    if (going) return;
    delete root.dataset.swipe;
    delete root.dataset.landing;
    window.dispatchEvent(new Event("turned"));
  });
}

/** Runs `fn` once no page is turning: videos and the 3D room wait for this, so nothing heavy starts mid-slide. */
export function afterTurn(fn: () => void) {
  if (document.documentElement.dataset.swipe) window.addEventListener("turned", fn, { once: true });
  else fn();
}

/** The browser drops clicks while a page is turning. A click on the arriving page (a quick Back, say) finishes the
    turn at three times the speed and then goes through. Double clicks and clicks in the first moments, when the
    page is still far from its place, are left alone. */
export function clickDuringTurn(e: MouseEvent) {
  if (!turning || !e.isTrusted || e.detail > 1 || performance.now() - turning.since < 250) return;
  const { clientX, clientY } = e;
  const { t } = turning;
  turning = null;
  document.getAnimations().forEach((a) => {
    if (/^(page|part)-/.test((a as CSSAnimation).animationName ?? "")) a.updatePlaybackRate(3);
  });
  t.finished.then(() => {
    document.elementFromPoint(clientX, clientY)?.closest<HTMLElement>("a[href], button")?.click();
  }, () => {});
}

/** the new page is in place */
export const swipeArrived = () => going?.arrived();

/** whether the visitor came to this page from Home, one step back in history */
export function cameFromHome(): boolean {
  type Nav = { currentEntry?: { index: number }; entries?: () => { url?: string }[] };
  const nav = (window as unknown as { navigation?: Nav }).navigation;
  try {
    const prev = nav?.currentEntry && nav.entries?.()[nav.currentEntry.index - 1];
    if (!prev?.url) return false;
    const u = new URL(prev.url);
    return u.origin === location.origin && u.pathname === "/";
  } catch {
    return false;
  }
}
