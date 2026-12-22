"use client";

import { useEffect, useSyncExternalStore } from "react";
import { currentMode, setMode, subscribe, watchSystem, type Mode } from "@/lib/theme";
import styles from "./ThemeSwitch.module.css";

/* One button: the sun in light mode, the moon (with its stars) in dark mode.
   The icons cross-fade without resizing; only the stars pop in. */
function Icon({ dark }: { dark: boolean }) {
  return (
    <span aria-hidden="true" className={styles.icon}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className={styles.layer} style={{ opacity: dark ? 0 : 1 }}>
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className={styles.layer}
        style={{ opacity: dark ? 1 : 0, overflow: "visible" }}
      >
        <path d="M20 14.2A8 8 0 1 1 9.8 4a6.5 6.5 0 0 0 10.2 10.2Z" fill="currentColor" />
        <path
          d="M17 3v4M15 5h4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          className={styles.star}
          style={{
            transformOrigin: "17px 5px",
            transitionDelay: dark ? ".18s" : "0s",
            transform: dark ? "scale(1) rotate(0deg)" : "scale(0) rotate(-90deg)",
            opacity: dark ? 1 : 0,
          }}
        />
        <path
          d="M20.5 8.5v2.4M19.3 9.7h2.4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          className={styles.star}
          style={{
            transformOrigin: "20.5px 9.7px",
            transitionDelay: dark ? ".3s" : "0s",
            transform: dark ? "scale(1)" : "scale(0)",
            opacity: dark ? 1 : 0,
          }}
        />
      </svg>
    </span>
  );
}

export default function ThemeSwitch() {
  /* null on the server and during hydration, then the real theme */
  const mode = useSyncExternalStore<Mode | null>(subscribe, currentMode, () => null);
  useEffect(() => watchSystem(), []);

  const dark = mode === "dark";

  return (
    <button
      type="button"
      className={styles.button}
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setMode(dark ? "light" : "dark", { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
    >
      {/* before hydration the icon follows the theme the head script set, via CSS */}
      <span className={mode === null ? styles.unhydrated : undefined}>
        <Icon dark={dark} />
      </span>
    </button>
  );
}
