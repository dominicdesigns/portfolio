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
// once hidden at the bottom it takes a clearer scroll up to bring it back, so it never flips back and forth on the
// edge (an iPhone's bars sliding in and out move that edge by themselves)
const BOTTOM_BACK = 72;
// the icons in the dock: 6px padding, 52px wide, 2px gaps (FloatingDock.module.css)
const STEP = 54;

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
  const hiddenRef = useRef(true);
  const revealedRef = useRef(false);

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
      const nearBottom = scrollable && max - y <= (revealedRef.current && hiddenRef.current ? BOTTOM_BACK : BOTTOM_GAP);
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
    <div className={styles.wrap + (hidden ? " " + styles.hidden : "")} inert={hidden}>
      <Dock pathname={pathname} />
    </div>
  );
}

/** The icons, with one button shape behind the current one, one hover shade and one label.
    Each glides from icon to icon; nothing fades out and in on the way, which would show as flashes. */
function Dock({ pathname }: { pathname: string }) {
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const [tip, setTip] = useState({ i: 0, width: 0, from: 0, on: false, glide: false });

  const tipEl = useRef<HTMLSpanElement>(null);

  // the first icon reached shows the label in place; from there, while it can still be seen, it glides
  const show = (i: number) => {
    const glide = !!tipEl.current && +getComputedStyle(tipEl.current).opacity > 0.02;
    const word = labels.current[i];
    setTip({ i, width: word?.offsetWidth ?? 0, from: word?.offsetLeft ?? 0, on: true, glide });
  };
  const here = ITEMS.findIndex((it) => !("external" in it) && (it.href === "/" ? pathname === "/" : pathname.startsWith(it.href)));
  const hide = () => setTip((t) => ({ ...t, on: false }));

  return (
    <nav
      className={styles.dock}
      aria-label="Site"
      data-floating-dock
      onPointerLeave={hide}
      onBlur={hide}
    >
      <span
        className={styles.shade + (tip.on ? " " + styles.shadeOn : "") + (tip.glide ? " " + styles.glide : "")}
        style={{ transform: `translateX(${tip.i * STEP}px)` }}
        aria-hidden="true"
      />
      {here >= 0 && (
        <span className={styles.knob} style={{ transform: `translateX(${here * STEP}px)` }} aria-hidden="true" />
      )}
      {ITEMS.map((it, i) => {
        const current = i === here;
        const inner = <span className={styles.icon}>{it.icon}</span>;
        const props = {
          href: it.href,
          className: styles.item + (current ? " " + styles.current : ""),
          "aria-label": it.label,
          onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && show(i),
          onFocus: (e: React.FocusEvent) => e.currentTarget.matches(":focus-visible") && show(i),
        };
        return "external" in it ? (
          <a key={it.href} {...props} target="_blank" rel="noopener">
            {inner}
          </a>
        ) : (
          <Link key={it.href} {...props} aria-current={current ? "page" : undefined}>
            {inner}
          </Link>
        );
      })}
      <span
        ref={tipEl}
        className={styles.tip + (tip.on ? " " + styles.tipOn : "") + (tip.glide ? " " + styles.glide : "")}
        style={{ transform: `translateX(${6 + 26 + tip.i * STEP - tip.width / 2}px)`, width: tip.width }}
        aria-hidden="true"
      >
        <span className={styles.words} style={{ transform: `translateX(${-tip.from}px)` }}>
          {ITEMS.map((it, i) => (
            <span
              key={it.href}
              ref={(el) => {
                labels.current[i] = el;
              }}
              className={styles.word}
            >
              {it.label}
            </span>
          ))}
        </span>
      </span>
    </nav>
  );
}
