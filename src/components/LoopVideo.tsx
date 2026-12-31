"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { afterFirstView, afterStill, onFirstFrame, rewind, stillStyle } from "@/lib/video";
import { afterTurn } from "@/lib/pageNav";

/* 1px past every edge: the frame's height is rarely a whole number of pixels, which left a thin line of its background */
const fill: CSSProperties = { position: "absolute", inset: -1, display: "block", width: "calc(100% + 2px)", height: "calc(100% + 2px)", maxWidth: "none", objectFit: "cover" };

/* A looping muted video over its still image. The still shows first and stays until the video has a frame to show.
   The video downloads after the page's pictures, only when it is near the screen, and plays only while on it.
   Fills its parent, which must be positioned. */
export default function LoopVideo({
  src,
  poster,
  label,
  eager,
  margin = "800px 0px",
}: {
  src: string;
  poster?: string;
  label?: string;
  /** the still is part of the first view: have it ready with the page */
  eager?: boolean;
  /** how far from the screen the video starts downloading */
  margin?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = useRef<HTMLImageElement>(null);
  const [near, setNear] = useState(false);
  const [showing, setShowing] = useState(false);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || near) return;
    let stop = () => {};
    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        stop = afterStill(still.current, () => afterTurn(() => setNear(true)));
      },
      { rootMargin: margin },
    );
    const cancel = afterFirstView(() => io.observe(v));
    return () => {
      cancel();
      io.disconnect();
      stop();
    };
  }, [near, margin]);

  useEffect(() => {
    const v = ref.current;
    if (!v || !near) return;
    v.muted = true;
    let inView = false;
    const play = () => {
      if (inView && !document.hidden && v.paused) v.play().catch(() => {});
    };
    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        if (inView) afterTurn(play);
        else v.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    let stop = () => {};
    let away = false;
    afterTurn(() => {
      if (away) return;
      stop = onFirstFrame(v, () => {
        setShowing(true);
        setCovered(true);
      });
    });
    /* Low Power Mode on iPhone blocks autoplay: the first touch starts it */
    addEventListener("touchstart", play, { passive: true });
    document.addEventListener("visibilitychange", play);
    return () => {
      inView = false;
      away = true;
      io.disconnect();
      stop();
      removeEventListener("touchstart", play);
      document.removeEventListener("visibilitychange", play);
      v.pause();
      // the page is put away: it comes back with the still, and the video plays from its start once the page has landed
      setCovered(false);
      setShowing(false);
      rewind(v);
    };
  }, [near]);

  return (
    <>
      {poster && (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={still} src={poster} alt="" loading={eager ? "eager" : "lazy"} decoding={eager ? "sync" : "async"} draggable={false} style={{ ...fill, ...stillStyle(covered) }} />
      )}
      <video
        ref={ref}
        src={near ? src : undefined}
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="auto"
        aria-label={label}
        aria-hidden={label ? undefined : true}
        style={{ ...fill, opacity: showing || !poster ? 1 : 0 }}
      />
    </>
  );
}
