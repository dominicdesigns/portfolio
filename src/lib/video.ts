import { afterTurn } from "@/lib/pageNav";

/** Calls `fn` once the video has a frame on screen. "playing" alone fires before that in Safari, which leaves an empty
    box for a moment; so the still image stays on top until then. */
export function onFirstFrame(v: HTMLVideoElement, fn: () => void): () => void {
  let off = false;
  const go = () => {
    if (!off) fn();
  };
  if (v.requestVideoFrameCallback) {
    const id = v.requestVideoFrameCallback(go);
    return () => {
      off = true;
      v.cancelVideoFrameCallback(id);
    };
  }
  const onTime = () => {
    if (v.currentTime > 0) go();
  };
  v.addEventListener("timeupdate", onTime);
  return () => {
    off = true;
    v.removeEventListener("timeupdate", onTime);
  };
}

/** Style of the still under a video. Once the video has been playing for a second it is hidden: a light still would show at
    the rounded corners of a dark video. Not sooner, as an iPhone can take a moment to really paint the video. */
export const stillStyle = (covered: boolean) => (covered ? ({ visibility: "hidden", transition: "visibility 0s 1000ms" } as const) : undefined);

/** Runs `fn` as soon as the visitor scrolls: they are on their way to the videos, so nothing should hold those up.
    Otherwise once the page has loaded and, on Home, the 3D room is built (it marks itself fc-built; 6s at most). */
export function afterFirstView(fn: () => void): () => void {
  let poll = 0;
  const stop = () => {
    clearInterval(poll);
    removeEventListener("scroll", onScroll);
  };
  const go = () => {
    stop();
    fn();
  };
  const onScroll = () => {
    if (window.scrollY > 40) go();
  };
  const started = performance.now();
  const ready = () =>
    document.readyState === "complete" &&
    (!document.querySelector(".fc-pre") || !!document.querySelector(".fc-built") || performance.now() - started > 6000);
  addEventListener("scroll", onScroll, { passive: true });
  poll = window.setInterval(() => ready() && go(), 200);
  if (window.scrollY > 40 || ready()) go();
  return stop;
}

/** Runs `fn` when `img` (the still shown before the video) has arrived, so a video's megabytes never hold up its picture. */
export function afterStill(img: HTMLImageElement | null, fn: () => void): () => void {
  if (!img || img.complete) {
    fn();
    return () => {};
  }
  img.addEventListener("load", fn, { once: true });
  img.addEventListener("error", fn, { once: true });
  return () => {
    img.removeEventListener("load", fn);
    img.removeEventListener("error", fn);
  };
}

/** Puts a video back to its first frame, the same picture as its still, once no page is turning. For a page that is put
    away: it comes back showing the stills, as Safari takes long to paint video frames into a page that slides in. */
export function rewind(v: HTMLVideoElement) {
  afterTurn(() => {
    if (v.paused && v.currentTime > 0) v.currentTime = 0;
  });
}
