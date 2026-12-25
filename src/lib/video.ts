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

/** Runs `fn` when the page has loaded and `img` (the still shown before the video) has arrived, so a video's megabytes
    never hold up the pictures. */
export function afterStill(img: HTMLImageElement | null, fn: () => void): () => void {
  let off = false;
  const go = () => {
    if (!off) fn();
  };
  const still = () => {
    if (!img || img.complete) return go();
    img.addEventListener("load", go, { once: true });
    img.addEventListener("error", go, { once: true });
  };
  if (document.readyState === "complete") still();
  else addEventListener("load", still, { once: true });
  return () => {
    off = true;
    removeEventListener("load", still);
    img?.removeEventListener("load", go);
    img?.removeEventListener("error", go);
  };
}
