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
    if (v.currentTime <= 0) return;
    v.removeEventListener("timeupdate", onTime);
    go();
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

/** Plays a looping video while its tile is on screen, and tells `show` when it can be shown instead of its still.
    An iPhone throws away the frames of a video that has scrolled far off, and takes a second or two to get them back:
    the video is black until then. So once it is more than half a screen away its still takes over again, and the video
    returns, from its start (the same picture), only when it is really playing. Returns the clean-up. */
export function playInView(v: HTMLVideoElement, threshold: number, show: (on: boolean) => void): () => void {
  let inView = false;
  let away = false;
  let shown = false;
  let cancel: (() => void) | null = null;
  let settle = 0;
  /** the frame that cuts the video off at its rounded corners */
  let frame = v.parentElement;
  while (frame && getComputedStyle(frame).overflowX === "visible") frame = frame.parentElement;

  const still = () => {
    clearTimeout(settle);
    if (frame) delete frame.dataset.live;
    cancel?.();
    cancel = null;
    if (!shown) return;
    shown = false;
    show(false);
  };
  const play = () => {
    if (away || !inView || document.hidden) return;
    if (!shown && !cancel)
      // the second frame: the first can be one it still had from before
      cancel = onFirstFrame(v, () => {
        cancel = onFirstFrame(v, () => {
          cancel = null;
          shown = true;
          show(true);
          // once the still is hidden and the video alone is on screen (see [data-live] in globals.css)
          settle = window.setTimeout(() => {
            if (frame) frame.dataset.live = "";
          }, 1300);
        });
      });
    if (v.paused) v.play().catch(() => {});
  };
  const near = new IntersectionObserver(
    ([e]) => {
      inView = e.isIntersecting;
      if (inView) afterTurn(play);
      else v.pause();
    },
    { threshold },
  );
  const far = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting || away) return;
      v.pause();
      still();
      rewind(v);
    },
    { rootMargin: "50% 0px" },
  );
  const onReady = () => afterTurn(play);
  const onVisible = () => (document.hidden ? v.pause() : play());
  v.muted = true;
  near.observe(v);
  far.observe(v);
  v.addEventListener("canplay", onReady);
  /* Low Power Mode on iPhone blocks autoplay: the first touch starts it */
  addEventListener("touchstart", play, { passive: true });
  document.addEventListener("visibilitychange", onVisible);
  return () => {
    away = true;
    near.disconnect();
    far.disconnect();
    v.removeEventListener("canplay", onReady);
    removeEventListener("touchstart", play);
    document.removeEventListener("visibilitychange", onVisible);
    v.pause();
    // the page is put away: it comes back with the still, and the video plays from its start once the page has landed
    still();
    rewind(v);
  };
}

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
