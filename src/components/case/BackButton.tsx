"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { swipeTo } from "@/lib/pageNav";
import styles from "./Case.module.css";

/* Port of the Framer override withSmartBack: goes back through history when the visitor came
   from another page of this site (so that page keeps its scroll), otherwise links to the homepage.
   When that page is Home, components/PageSwipe handles the click first.
   Without Lenis, Next.js already opens a new page at the top, so only the back logic remains. */
function hasPreviousPageOnSite(): boolean {
  const nav = (window as unknown as { navigation?: { currentEntry?: { index: number }; entries?: () => { url?: string }[] } })
    .navigation;
  try {
    if (nav?.currentEntry && typeof nav.entries === "function") {
      const prev = nav.entries()[nav.currentEntry.index - 1];
      if (!prev?.url) return false;
      return new URL(prev.url).origin === window.location.origin;
    }
  } catch {}
  // browsers without the Navigation API: in-app navigation keeps the first loaded entry
  try {
    const first = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const firstUrl = first?.name ? new URL(first.name) : null;
    if (firstUrl && firstUrl.origin === window.location.origin) {
      const clean = (p: string) => p.replace(/\/$/, "");
      return clean(firstUrl.pathname) !== clean(window.location.pathname) && window.history.length > 1;
    }
  } catch {}
  return false;
}

export default function BackButton() {
  const router = useRouter();
  useEffect(() => {
    router.prefetch("/");
  }, [router]);
  useEffect(() => {
    // a case study always opens with the title in view, unless the visitor came back through history
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type !== "back_forward") window.scrollTo(0, 0);
  }, []);

  return (
    <Link
      href="/"
      aria-label="Back"
      className={styles.back}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return;
        e.preventDefault();
        swipeTo("back", () => (hasPreviousPageOnSite() ? window.history.back() : router.push("/")));
      }}
    >
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <path d="M19 12H5M10 17l-5-5 5-5" />
      </svg>
    </Link>
  );
}
