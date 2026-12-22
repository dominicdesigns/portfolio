"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, type ReactNode } from "react";

/* Wraps every page. After the case-study Back button swipes a page out (see BackButton), the page
   we land on slides in from the left. It runs before the first paint of the new page, so the
   page never flashes in place first, and it only animates transform and opacity. */
export default function PageSwipe({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // drop the held end state of the swipe-out
    el.getAnimations().forEach((a) => a.cancel());
    let at = 0;
    try {
      at = Number(sessionStorage.getItem("dl-swipe") || 0);
      sessionStorage.removeItem("dl-swipe");
    } catch {}
    if (!at || Date.now() - at > 2000) return;
    el.animate(
      [
        { transform: "translateX(max(-12vw, -120px))", opacity: 0 },
        { transform: "translateX(0)", opacity: 1 },
      ],
      { duration: 300, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
    );
  }, [pathname]);

  return (
    <div id="page-root" ref={ref}>
      {children}
    </div>
  );
}
