"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import type { HeroImage } from "@/lib/caseHeroes";
import { CASE_PATHS, afterTurn, cameFromHome, clickDuringTurn, pageFetched, pendingSwipe, steadyImages, swipeArrived, swipeTo } from "@/lib/pageNav";

/** Case studies opened from within the site start at the back button, 24px from the top of the screen, with the
    header just above. Measured from the layout, so a running entrance animation doesn't shift it. */
function landing() {
  let el = [...document.querySelectorAll<HTMLElement>("#page-root [data-case-back]")].find((b) => b.offsetParent) ?? null;
  let top = el ? -24 : 0;
  for (; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
  return Math.max(0, top);
}

/* Wraps every page and plays the swipe between Home (or Work) and the case studies (see lib/pageNav). */
export default function PageSwipe({ children, heroes }: { children: ReactNode; heroes: Record<string, HeroImage> }) {
  const pathname = usePathname();
  const router = useRouter();
  const shown = useRef(pathname);
  /** where each page was scrolled to when a case study was opened from it */
  const spots = useRef<Record<string, number>>({});

  /** the case study being fetched after a click, if it wasn't there yet */
  const opening = useRef<string | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // while a page is turning, clicks land on the document itself
      if (e.target === document.documentElement) return clickDuringTurn(e);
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
        if (opening.current) return void (opening.current = href);
        opening.current = href;
        pageFetched(href).then(() => {
          const to = opening.current;
          opening.current = null;
          if (!to || shown.current !== pathname) return;
          spots.current[pathname] = window.scrollY;
          swipeTo("forward", () => router.push(to, { scroll: false }));
        });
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

  // Have each case study's first image ready before it is opened, so nothing downloads or unpacks while the page
  // slides in. Waits until the page and the 3D room are done, so it never competes with them.
  useEffect(() => {
    const ready: Record<string, HTMLImageElement> = {};
    let idle = 0;
    const load = () => {
      for (const [path, h] of Object.entries(heroes)) {
        const img = new Image();
        img.fetchPriority = "low";
        if (h.sizes) img.sizes = h.sizes;
        if (h.srcSet) img.srcset = h.srcSet;
        img.src = h.src;
        ready[path] = img;
      }
    };
    const started = performance.now();
    const poll = window.setInterval(() => {
      const room = window.scrollY < 40 && document.querySelector(".fc-pre") && !document.querySelector(".fc-built");
      if (document.readyState !== "complete" || (room && performance.now() - started < 8000)) return;
      clearInterval(poll);
      idle = window.setTimeout(load, 300);
    }, 300);
    // unpack it as soon as the pointer reaches the link, or the finger touches it
    const warm = (e: Event) => {
      const href = (e.target as Element | null)?.closest?.("a[href]")?.getAttribute("href");
      if (href) ready[href]?.decode().catch(() => {});
    };
    addEventListener("pointerover", warm, { passive: true });
    addEventListener("pointerdown", warm, { passive: true });
    return () => {
      clearInterval(poll);
      clearTimeout(idle);
      removeEventListener("pointerover", warm);
      removeEventListener("pointerdown", warm);
    };
  }, [heroes]);

  // Safari's own Back button and the swipe from the edge of the screen
  useEffect(() => {
    window.addEventListener("popstate", steadyImages, true);
    return () => window.removeEventListener("popstate", steadyImages, true);
  }, []);

  // before the new page's first paint
  useLayoutEffect(() => {
    if (shown.current === pathname) return;
    shown.current = pathname;
    const dir = pendingSwipe();
    if (dir) window.scrollTo({ top: dir === "back" ? (spots.current[pathname] ?? 0) : landing(), behavior: "instant" });
    // Next.js keeps the previous page in memory with its videos paused: start the looping ones again,
    // once the page has landed
    const loops = [...document.querySelectorAll<HTMLVideoElement>("#page-root video[autoplay]")].filter((v) => v.offsetParent);
    if (dir) loops.forEach((v) => v.pause());
    afterTurn(() => loops.forEach((v) => v.paused && v.offsetParent && v.play().catch(() => {})));
    swipeArrived();
  }, [pathname]);

  return <div id="page-root">{children}</div>;
}
