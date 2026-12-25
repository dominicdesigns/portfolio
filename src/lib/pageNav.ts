/* The swipe between Home (or Work) and a case study. Home glides out to the left and the case study settles in
   from the right; Back does the reverse. The browser animates pictures of the two pages (a view transition),
   so it stays off the main thread; browsers without that simply show the new page.
   Pages change in place, never as a full page load: Next.js keeps Home mounted in the background, so its
   3D room (components/hero/Hero) is still there and running when the visitor comes back.
   components/PageSwipe drives this. */

export const CASE_PATHS = ["/contovista", "/lisk", "/aiaibot", "/unexpected-italy"];

export type SwipeDir = "back" | "forward";

type Going = { dir: SwipeDir; arrived: () => void };
let going: Going | null = null;

/** the direction of a swipe whose page has not arrived yet */
export const pendingSwipe = () => going?.dir ?? null;

/** Swipes to another page; `go` starts the navigation. The page being left stays on screen, and moves out
    together with the new one moving in (globals.css, [data-swipe]), so there is never an empty moment between. */
export function swipeTo(dir: SwipeDir, go: () => void) {
  if (going) return;
  const doc = document as Document & {
    startViewTransition?: (cb: () => Promise<void>) => { ready: Promise<void>; finished: Promise<void> };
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
  // never hold the screen for a page that is slow to arrive
  setTimeout(mine.arrived, 1500);
  if (plain) return go();
  root.dataset.swipe = dir;
  const t = doc.startViewTransition!(
    () =>
      new Promise<void>((resolve) => {
        done = resolve;
        go();
      }),
  );
  t.ready.catch(() => {});
  t.finished.catch(() => {}).then(() => {
    if (!going) delete root.dataset.swipe;
  });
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
