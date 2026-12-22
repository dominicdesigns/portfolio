"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Media } from "@/content/cases";
import styles from "./CaseMedia.module.css";

/* Plays only while on screen; iOS needs muted + inline as both properties and attributes. */
function Video({ m, alt }: { m: Media; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current?.parentElement;
    if (!v) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "480px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !near) return;
    v.muted = true;
    v.playsInline = true;
    let inView = false;
    const tryPlay = () => {
      if (inView && !document.hidden && v.paused) v.play().catch(() => {});
    };
    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        if (inView) tryPlay();
        else v.pause();
      },
      { threshold: 0.2 },
    );
    const onVis = () => (document.hidden ? v.pause() : tryPlay());
    io.observe(v);
    v.addEventListener("canplay", tryPlay);
    addEventListener("touchstart", tryPlay, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      v.removeEventListener("canplay", tryPlay);
      removeEventListener("touchstart", tryPlay);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [near]);

  return (
    <div className={styles.media}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {m.poster && <img src={m.poster} alt={alt} loading="lazy" decoding="async" className={styles.cover} />}
      <video
        ref={ref}
        src={near ? m.src : undefined}
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="auto"
        onPlaying={() => setPlaying(true)}
        className={styles.cover}
        style={{ opacity: !m.poster || playing ? 1 : 0 }}
        aria-hidden="true"
      />
    </div>
  );
}

export default function CaseMedia({ name, slug, media }: { name: string; slug: string; media: Media[] }) {
  return (
    <div className={styles.grid}>
      {media.map((m, i) => {
        const video = /\.mp4$/i.test(m.src);
        const alt = `${name}: ${m.label}`;
        return (
          <Link
            key={m.src}
            href={`/${slug}`}
            aria-label={alt}
            className={`${styles.tile} ${i === 0 ? styles.wide : ""}`}
            style={{ background: m.background }}
          >
            {video ? (
              <Video m={m} alt={alt} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={m.src} alt={alt} loading="lazy" decoding="async" className={`${styles.media} ${styles.contain}`} />
            )}
            {video && <i className={styles.live} title="Animated" />}
            <span className={styles.label}>{m.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
