"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./LetterCascadeTag.module.css";

/* Port of the Framer code component "LetterCascadeTag": a pill whose letters
   brighten one after another in a loop. Same timing as live (2.2s cycle,
   0.09s between letters); it only runs while the pill is near the viewport. */
export default function LetterCascadeTag({
  text,
  cycle = 2.2,
  stagger = 0.09,
}: {
  text: string;
  cycle?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className={styles.tag}>
      <span className={styles.sr}>{text}</span>
      <span className={styles.text} aria-hidden="true">
        {text.split("").map((ch, i) => {
          const c = ch === " " ? "\u00a0" : ch;
          return (
            <span key={i} className={styles.letter}>
              {c}
              <span
                className={styles.hl}
                style={{
                  animationDuration: `${cycle}s`,
                  animationDelay: `${i * stagger}s`,
                  animationPlayState: running ? "running" : "paused",
                }}
              >
                {c}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
