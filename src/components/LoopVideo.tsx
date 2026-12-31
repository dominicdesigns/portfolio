"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { afterFirstView, afterStill, playInView, stillStyle } from "@/lib/video";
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
    return playInView(v, 0.15, setShowing);
  }, [near]);

  return (
    <>
      {poster && (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={still} src={poster} alt="" loading={eager ? "eager" : "lazy"} decoding={eager ? "sync" : "async"} draggable={false} style={{ ...fill, ...stillStyle(showing) }} />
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
        style={{ ...fill, opacity: showing ? 1 : 0 }}
      />
    </>
  );
}
