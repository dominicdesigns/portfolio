"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Media } from "@/content/cases";
import styles from "./CaseMedia.module.css";
import { optimized } from "@/lib/img";
import { afterTurn } from "@/lib/pageNav";
import { afterFirstView, afterStill, onFirstFrame, rewind, stillStyle } from "@/lib/video";

/* tile widths as laid out: 24px page margins on phones, 40px up to 1104px, then a 1024px column */
const WIDE = "(max-width: 479.98px) calc(100vw - 48px), (max-width: 1103.98px) calc(100vw - 80px), 1024px";
const HALF = "(max-width: 479.98px) calc(50vw - 28px), (max-width: 1103.98px) calc(50vw - 44px), 508px";

/* Plays only while on screen; iOS needs muted + inline as both properties and attributes. */
function Video({ m, alt, sizes }: { m: Media; alt: string; sizes: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = useRef<HTMLImageElement>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [covered, setCovered] = useState(false);

  /* a video starts downloading when its tile is about to scroll into view (300px ahead) and its still is there;
     before the visitor scrolls, it lets the page and the 3D room load first */
  useEffect(() => {
    const v = ref.current?.parentElement;
    if (!v) return;
    let stop = () => {};
    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        stop = afterStill(still.current, () => setNear(true));
      },
      { rootMargin: "300px 0px" },
    );
    const cancel = afterFirstView(() => io.observe(v));
    return () => {
      cancel();
      stop();
      io.disconnect();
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
    let stop = () => {};
    let away = false;
    afterTurn(() => {
      if (away) return;
      stop = onFirstFrame(v, () => {
        setPlaying(true);
        setCovered(true);
      });
    });
    const onReady = () => afterTurn(tryPlay);
    v.addEventListener("canplay", onReady);
    addEventListener("touchstart", tryPlay, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      inView = false;
      away = true;
      stop();
      v.pause();
      // the page is put away: it comes back with the still, and the video plays from its start once the page has landed
      setCovered(false);
      setPlaying(false);
      rewind(v);
      v.removeEventListener("canplay", onReady);
      removeEventListener("touchstart", tryPlay);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [near]);

  return (
    <div className={styles.media}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {m.poster && <img ref={still} {...optimized(m.poster, sizes)} alt={alt} loading="lazy" decoding="async" className={styles.cover} style={stillStyle(covered)} />}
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
    const onScroll = () => window.scrollY > 40 && fetchAll();
    if (document.readyState === "complete") fetchAll();
    else {
      addEventListener("load", fetchAll, { once: true });
      addEventListener("scroll", onScroll, { passive: true, once: true });
    }
    return () => {
      removeEventListener("load", fetchAll);
      removeEventListener("scroll", onScroll);
    };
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
