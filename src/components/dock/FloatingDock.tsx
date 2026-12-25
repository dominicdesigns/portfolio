"use client";

// The floating dock: Home, Work, Experiments, About, Resume, fixed at the bottom centre of every page
// except the case studies, as on the live site.
// Same look as the live Framer component; the show/hide logic is ported from its code override
// withScrollHideFade (Examples.tsx): hidden until the first real scroll past 60px, then shown for the
// rest of the visit, except within 24px of the page bottom so it never covers the footer.
import { startTransition, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CASE_PATHS } from "@/lib/pageNav";
import { ICONS } from "./icons";
import styles from "./FloatingDock.module.css";

const ITEMS = [
  { href: "/", label: "Home", icon: ICONS.home },
  { href: "/work", label: "Work", icon: ICONS.work },
  { href: "/experiments", label: "Experiments", icon: ICONS.experiments },
  { href: "/about", label: "About", icon: ICONS.about },
  { href: "/domenico-loia-resume.pdf", label: "Resume", icon: ICONS.resume, external: true },
] as const;

const REVEAL_AT = 60;
const BOTTOM_GAP = 24;

// once revealed, it stays revealed when moving between pages in the same visit
let revealedThisVisit = false;

declare global {
  interface Window {
    __dockHoldUntil?: number;
  }
}

export default function FloatingDock() {
  const pathname = usePathname();
  const off = CASE_PATHS.includes(pathname);
  // false on server and client alike on the first load, so hydration matches
  const [hidden, setHidden] = useState(true);
  const [gone, setGone] = useState(true); // visibility:hidden once the exit has finished
  const hiddenRef = useRef(true);
  const revealedRef = useRef(false);

  useEffect(() => {
    if (!hidden) {
      startTransition(() => setGone(false));
      return;
    }
    const t = window.setTimeout(() => startTransition(() => setGone(true)), 320);
    return () => window.clearTimeout(t);
  }, [hidden]);

  useEffect(() => {
    if (off) return;
    if (revealedThisVisit) revealedRef.current = true;
    let lastHeight = document.documentElement.scrollHeight;
    let ticking = false;
    let frame = 0;

    const update = () => {
      ticking = false;
      // ignore scrolls caused by the page changing height: only the visitor's own scrolling moves the dock
      const height = document.documentElement.scrollHeight;
      const heightChanged = Math.abs(height - lastHeight) > 1;
      lastHeight = height;
      const held = (window.__dockHoldUntil || 0) > performance.now();
      if (revealedRef.current && (heightChanged || held)) return;

      const y = window.scrollY || 0;
      const max = Math.max(height - window.innerHeight, 0);
      const scrollable = max > REVEAL_AT + BOTTOM_GAP;
      // the first real scroll reveals it for the rest of the visit; short pages show it straight away
      if (!revealedRef.current && (y > REVEAL_AT || !scrollable)) {
        revealedRef.current = true;
        revealedThisVisit = true;
      }
      const nearBottom = scrollable && max - y <= BOTTOM_GAP;
      const next = !revealedRef.current || nearBottom;
      if (next !== hiddenRef.current) {
        hiddenRef.current = next;
        startTransition(() => setHidden(next));
      }
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname, off]);

  if (off) return null;

  return (
    <div
      className={styles.wrap + (hidden ? " " + styles.hidden : "")}
      style={{ visibility: gone ? "hidden" : "visible" }}
      inert={hidden}
    >
      <nav className={styles.dock} aria-label="Site" data-floating-dock>
        {ITEMS.map((it) => {
          const current = !("external" in it) && (it.href === "/" ? pathname === "/" : pathname.startsWith(it.href));
          const inner = (
            <>
              {current && <span className={styles.knob} aria-hidden="true" />}
              <span className={styles.icon}>{it.icon}</span>
              <span className={styles.label} aria-hidden="true">
                <span>{it.label}</span>
              </span>
            </>
          );
          const cls = styles.item + (current ? " " + styles.current : "");
          return "external" in it ? (
            <a key={it.href} href={it.href} target="_blank" rel="noopener" className={cls} aria-label={it.label}>
              {inner}
            </a>
          ) : (
            <Link
              key={it.href}
              href={it.href}
              className={cls}
              aria-label={it.label}
              aria-current={current ? "page" : undefined}
            >
              {inner}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
