"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* Holds the case-study hero's arrival motion until its image (or video poster) is decoded, so the
   headline and the image come in together instead of the image popping in afterwards. Never waits
   longer than 450ms, so a slow connection still sees the text straight away. */
export default function HeroReveal({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      requestAnimationFrame(() => el.setAttribute("data-ready", ""));
    };
    const timer = setTimeout(go, 450);
    const img = el.querySelector("img");
    const video = el.querySelector("video");
    const src = img ? null : video?.getAttribute("poster");
    const pic = img || (src ? Object.assign(new Image(), { src }) : null);
    if (pic) {
      (pic.complete && pic.naturalWidth ? Promise.resolve() : pic.decode()).then(go, go);
    } else go();
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
