"use client";

import { useEffect, useRef } from "react";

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

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      style={{ display: "block", width: "100%", aspectRatio: String(ratio), objectFit: "cover", borderRadius: radius, background: "var(--track)" }}
    />
  );
}
