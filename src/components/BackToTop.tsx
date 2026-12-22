"use client";

// Back to top: a round button fixed in the bottom-right corner, styled like the "View case study" button
// (tile fill, hairline border, soft shadow) with the same chevron, pointing up. It fades in once you've scrolled
// past the first screen and glides back to the top. If the floating dock would overlap it (phones), it sits above the dock.
// Ported from the live Framer component Motion/BackToTop.tsx. Live shows it on the case study pages only.
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./BackToTop.module.css";

const UP = (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.5 10 8 5.5 12.5 10" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
function glideTop() {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const from = window.scrollY;
  if (reduce || from < 2) {
    window.scrollTo(0, 0);
    return;
  }
  const dur = Math.min(1400, Math.max(700, from * 0.35)),
    t0 = performance.now();
  let stop = false;
  const cancel = () => {
    stop = true;
  };
  window.addEventListener("wheel", cancel, { once: true, passive: true });
  window.addEventListener("touchstart", cancel, { once: true, passive: true });
  const step = (now: number) => {
    if (stop) return;
    const k = Math.min(1, (now - t0) / dur);
    window.scrollTo(0, from * (1 - easeInOut(k)));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

type Props = { showAfter?: number; offset?: number; label?: string };

export default function BackToTop({ showAfter = 100, offset = 24, label = "Back to top" }: Props) {
  const [on, setOn] = useState(false);
  const [bottom, setBottom] = useState(offset);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      setMounted(true);
      setOn(window.scrollY > (window.innerHeight * showAfter) / 100);
      /* sit above the floating dock where they would overlap (narrow screens) */
      let b = offset;
      const dock = document.querySelector("[data-floating-dock]") as HTMLElement | null;
      if (dock) {
        const r = dock.getBoundingClientRect(),
          left = window.innerWidth - offset - 48;
        const visible = r.width > 0 && getComputedStyle(dock).opacity !== "0" && r.top < window.innerHeight;
        if (visible && r.right > left - 8) b = Math.max(b, window.innerHeight - r.top + 16);
      }
      setBottom(b);
    };
    const q = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    q();
    window.addEventListener("scroll", q, { passive: true });
    window.addEventListener("resize", q);
    return () => {
      window.removeEventListener("scroll", q);
      window.removeEventListener("resize", q);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [showAfter, offset]);

  if (!mounted) return null;
  return createPortal(
    <button
      type="button"
      className={styles.btt + (on ? " " + styles.on : "")}
      aria-label={label}
      title={label}
      tabIndex={on ? 0 : -1}
      style={{ right: offset, bottom }}
      onClick={glideTop}
    >
      {UP}
    </button>,
    document.body,
  );
}
