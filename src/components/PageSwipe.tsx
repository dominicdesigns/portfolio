"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { CASE_PATHS, cameFromHome, pendingSwipe, swipeArrived, swipeTo } from "@/lib/pageNav";

/* Wraps every page and plays the swipe between Home (or Work) and the case studies (see lib/pageNav). */
export default function PageSwipe({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const shown = useRef(pathname);
  /** where each page was scrolled to when a case study was opened from it */
  const spots = useRef<Record<string, number>>({});

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a || a.getAttribute("target") === "_blank") return;
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = a.getAttribute("href")!;
      const open = href !== pathname && CASE_PATHS.includes(href);
      const back = href === "/" && CASE_PATHS.includes(pathname) && cameFromHome();
      if (!open && !back) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (pendingSwipe()) return;
      if (open) {
        spots.current[pathname] = window.scrollY;
        swipeTo("forward", () => router.push(href));
      } else swipeTo("back", () => window.history.back());
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [pathname, router]);

  // Fetch the case studies' pages (small text files) straight away, ahead of the videos, so a click on one
  // never has to wait. The link's own fetch only starts once it is on screen, behind the videos.
  useEffect(() => {
    CASE_PATHS.forEach((p) => router.prefetch(p));
  }, [router]);

  // before the new page's first paint
  useLayoutEffect(() => {
    if (shown.current === pathname) return;
    shown.current = pathname;
    const dir = pendingSwipe();
    if (dir) window.scrollTo({ top: dir === "back" ? (spots.current[pathname] ?? 0) : 0, behavior: "instant" });
    // Next.js keeps the previous page in memory with its videos paused: start the looping ones again
    document.querySelectorAll<HTMLVideoElement>("#page-root video[autoplay]").forEach((v) => {
      if (v.paused && v.offsetParent) v.play().catch(() => {});
    });
    swipeArrived();
  }, [pathname]);

  return <div id="page-root">{children}</div>;
}
