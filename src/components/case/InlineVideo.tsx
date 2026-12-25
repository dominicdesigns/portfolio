"use client";

import { useEffect, useState } from "react";
import type React from "react";
import LoopVideo from "@/components/LoopVideo";
import { posterUrl } from "@/lib/img";

/* Looping muted video that plays only while on screen, like Framer's Video component. */
export default function InlineVideo({
  src,
  poster,
  ratio = 4 / 3,
  radius = 12,
  label,
  eager,
}: {
  src: string;
  poster?: string;
  ratio?: number;
  radius?: number;
  label?: string;
  eager?: boolean;
}) {
  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: String(ratio), overflow: "hidden", borderRadius: radius, background: "var(--track)" }}>
      <LoopVideo src={src} poster={posterUrl(poster, 1024)} label={label} eager={eager} />
    </div>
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
