"use client";

import { useEffect, useRef } from "react";

/* Same flag and placement as the live withLocationFlag override, but rendered in the markup
   instead of being added to the page afterwards. */
const FLAGS = {
  Switzerland: {
    w: 16,
    h: 16,
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="16" height="16" shapeRendering="crispEdges" style={{ display: "block" }}>
        <rect width="32" height="32" fill="#DA291C" />
        <path d="M13 6h6v7h7v6h-7v7h-6v-7H6v-6h7z" fill="#fff" />
      </svg>
    ),
  },
  Italy: {
    w: 18,
    h: 12,
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 12" width="18" height="12" shapeRendering="crispEdges" style={{ display: "block" }}>
        <rect width="6" height="12" fill="#009246" />
        <rect x="6" width="6" height="12" fill="#F1F2F1" />
        <rect x="12" width="6" height="12" fill="#CE2B37" />
      </svg>
    ),
  },
};

export default function LocationFlag({ country }: { country: keyof typeof FLAGS }) {
  const ref = useRef<HTMLSpanElement>(null);
  const f = FLAGS[country];

  // keeps the flag on whole device pixels so its edges and the cross stay sharp
  useEffect(() => {
    const flag = ref.current;
    if (!flag) return;
    let raf = 0;
    const snap = () => {
      const dpr = window.devicePixelRatio || 1;
      flag.style.transform = "";
      const r = flag.getBoundingClientRect();
      const x = (r.left + window.scrollX) * dpr;
      const y = (r.top + window.scrollY) * dpr;
      const dx = (Math.round(x) - x) / dpr;
      const dy = (Math.round(y) - y) / dpr;
      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) flag.style.transform = "translate(" + dx.toFixed(3) + "px, " + dy.toFixed(3) + "px)";
    };
    const resnap = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(snap);
    };
    resnap();
    const ro = new ResizeObserver(resnap);
    ro.observe(document.body);
    window.addEventListener("resize", resnap);
    document.fonts?.ready.then(resnap);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", resnap);
    };
  }, []);

  return (
    <span
      ref={ref}
      data-flag={country}
      aria-hidden="true"
      style={{
        display: "inline-block",
        width: f.w,
        height: f.h,
        marginLeft: 6,
        borderRadius: 2,
        overflow: "hidden",
        lineHeight: 0,
        flexShrink: 0,
        // centred on the capitals: Inter cap height is ~0.727em
        verticalAlign: `calc(0.3635em - ${f.h / 2}px)`,
      }}
    >
      {f.svg}
    </span>
  );
}
