"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/* The live site's scroll-in effect: the block fades in and rises 16px over 0.45s, once, as soon as its
   edge enters the screen. The hidden start state is CSS (globals.css, [data-rise]), so nothing flashes first
   and it stays visible without JavaScript. */
export default function Reveal({
  as: Tag = "div",
  children,
  ...rest
}: {
  as?: "div" | "section";
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.rise === "in") return; // already there: coming back to this page changes nothing
    const io = new IntersectionObserver(([e]) => {
      // blocks already scrolled past (coming back further down the page) are simply there
      if (!e.isIntersecting && e.boundingClientRect.bottom > 0) return;
      el.setAttribute("data-rise", "in");
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} data-rise="" suppressHydrationWarning {...rest}>
      {children}
    </Tag>
  );
}
