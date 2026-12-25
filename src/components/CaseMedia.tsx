"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Media } from "@/content/cases";
import styles from "./CaseMedia.module.css";
import { optimized } from "@/lib/img";
import { afterTurn } from "@/lib/pageNav";
import { afterStill, onFirstFrame } from "@/lib/video";

/* tile widths as laid out: 24px page margins on phones, 40px up to 1104px, then a 1024px column */
const WIDE = "(max-width: 479.98px) calc(100vw - 48px), (max-width: 1103.98px) calc(100vw - 80px), 1024px";
const HALF = "(max-width: 479.98px) calc(50vw - 28px), (max-width: 1103.98px) calc(50vw - 44px), 508px";

/* Plays only while on screen; iOS needs muted + inline as both properties and attributes. */
function Video({ m, alt, sizes }: { m: Media; alt: string; sizes: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = useRef<HTMLImageElement>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);

  /* videos only start downloading once the page (and the 3D scene) has loaded and the browser is idle,
     and only when the tile is about to scroll into view (300px ahead), so they never compete with the first view */
  useEffect(() => {
    const v = ref.current?.parentElement;
    if (!v) return;
    let io: IntersectionObserver | null = null;
    let idle = 0;
    let stop = () => {};
    const watch = () => {
      io = new IntersectionObserver(
        (es) => {
          if (es.some((e) => e.isIntersecting)) {
            stop = afterStill(still.current, () => setNear(true));
            io?.disconnect();
          }
        },
        { rootMargin: "300px 0px" },
      );
      io.observe(v);
    };
    let poll = 0;
    let cap = 0;
    const whenIdle = () => {
      clearInterval(poll);
      clearTimeout(cap);
      idle = typeof requestIdleCallback === "function" ? requestIdleCallback(watch, { timeout: 1500 }) : setTimeout(watch, 300) as unknown as number;
    };
    /* on Home, also wait for the 3D room to finish building (it marks itself fc-built), at most 6s */
    const afterLoad = () => {
      if (!document.querySelector(".fc-pre") || document.querySelector(".fc-built")) return whenIdle();
      poll = window.setInterval(() => document.querySelector(".fc-built") && whenIdle(), 250);
      cap = window.setTimeout(whenIdle, 6000);
    };
    if (document.readyState === "complete") afterLoad();
    else addEventListener("load", afterLoad, { once: true });
    return () => {
      removeEventListener("load", afterLoad);
      clearInterval(poll);
      clearTimeout(cap);
      if (typeof cancelIdleCallback === "function") cancelIdleCallback(idle);
      clearTimeout(idle);
      stop();
      io?.disconnect();
    };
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
        if (inView) afterTurn(tryPlay);
        else v.pause();
      },
      { threshold: 0.2 },
    );
    const onVis = () => (document.hidden ? v.pause() : tryPlay());
    io.observe(v);
    const stop = onFirstFrame(v, () => setPlaying(true));
    const onReady = () => afterTurn(tryPlay);
    v.addEventListener("canplay", onReady);
    addEventListener("touchstart", tryPlay, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      inView = false;
      stop();
      v.removeEventListener("canplay", onReady);
      removeEventListener("touchstart", tryPlay);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [near]);

  return (
    <div className={styles.media}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {m.poster && <img ref={still} {...optimized(m.poster, sizes)} alt={alt} loading="lazy" decoding="async" className={styles.cover} />}
      <video
        ref={ref}
        src={near ? m.src : undefined}
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="auto"
        className={styles.cover}
        style={{ opacity: !m.poster || playing ? 1 : 0 }}
        aria-hidden="true"
      />
    </div>
  );
}

export default function CaseMedia({ name, slug, media }: { name: string; slug: string; media: Media[] }) {
  const grid = useRef<HTMLDivElement>(null);

  /* fetch the still images of the screens as soon as the page has loaded, ahead of any video, instead of when they
     are about to scroll into view: Safari starts those late */
  useEffect(() => {
    const fetchAll = () => grid.current?.querySelectorAll("img").forEach((i) => (i.loading = "eager"));
    if (document.readyState === "complete") fetchAll();
    else addEventListener("load", fetchAll, { once: true });
    return () => removeEventListener("load", fetchAll);
  }, []);

  return (
    <div className={styles.grid} ref={grid}>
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
              <Video m={m} alt={alt} sizes={i === 0 ? WIDE : HALF} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img {...optimized(m.src, i === 0 ? WIDE : HALF)} alt={alt} loading="lazy" decoding="async" className={`${styles.media} ${styles.contain}`} />
            )}
            {video && <i className={styles.live} title="Animated" />}
            <span className={styles.label}>{m.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
