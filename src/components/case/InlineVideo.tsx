"use client";

import { useEffect, useRef, useState } from "react";
import type React from "react";
import { posterUrl } from "@/lib/img";
import { afterTurn } from "@/lib/pageNav";

/* Looping muted video that plays only while on screen, like Framer's Video component. */
export default function InlineVideo({
  src,
  poster,
  ratio = 4 / 3,
  radius = 12,
  label,
}: {
  src: string;
  poster?: string;
  ratio?: number;
  radius?: number;
  label?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const near = useNear(ref);

  useEffect(() => {
    const v = ref.current;
    if (!v || !near) return;
    v.muted = true;
    let inView = false;
    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        if (inView) afterTurn(() => inView && v.play().catch(() => {}));
        else v.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => {
      inView = false;
      io.disconnect();
    };
  }, [near]);

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={posterUrl(poster, 1024)}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      style={{ display: "block", width: "100%", aspectRatio: String(ratio), objectFit: "cover", borderRadius: radius, background: "var(--track)" }}
    />
  );
}

/* true once the element is within about a screen of the viewport, so videos further down the page
   don't download (and compete with the first images) on load */
export function useNear(ref: React.RefObject<Element | null>, margin = "800px 0px") {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, near]);
  return near;
}
