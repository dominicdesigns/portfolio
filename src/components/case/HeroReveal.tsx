"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/* The case-study hero's text and frame animate in straight away. This only tells the CSS when the hero
   picture (or the video's poster) is decoded, so the picture fades in then instead of popping in.
   A picture that is already cached is marked before the first paint, so it never fades at all. */
export default function HeroReveal({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      el.setAttribute("data-img", "");
    };
    const img = el.querySelector("img");
    const video = el.querySelector("video");
    const src = img ? null : video?.getAttribute("poster");
    const pic = img || (src ? Object.assign(new Image(), { src }) : null);
    if (!pic || (pic.complete && pic.naturalWidth)) return show();
    pic.decode().then(show, show);
    const cap = setTimeout(show, 2000);
    return () => clearTimeout(cap);
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
