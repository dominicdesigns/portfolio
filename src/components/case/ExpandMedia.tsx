"use client";

/* Port of the Framer code component Motion/ExpandVideo.tsx (same look, timing and behaviour),
   extended to images so the hero and closing images open in the same viewer. */

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { optimized, largest } from "@/lib/img";
import { onFirstFrame } from "@/lib/video";
import { useNear } from "./InlineVideo";

const BACKDROP = "rgba(12, 12, 12, 0.95)";
const BTN = "#4D4D4D";
const BTN_HOVER = "#707070";
const MONO = 'ui-monospace, "SF Mono", "JetBrains Mono", Menlo, monospace';
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPRING = { type: "spring", stiffness: 300, damping: 30 } as const;
const resetBtn: React.CSSProperties = {
  border: "none",
  margin: 0,
  padding: 0,
  font: "inherit",
  color: "inherit",
  background: "transparent",
  textAlign: "left",
  WebkitTapHighlightColor: "transparent",
};

const isImage = (k: string) => k === "image";

const ExpandIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ flex: "none" }}>
    <path d="M6 2H2v4M10 2h4v4M2 10v4h4M14 10v4h-4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 6L18 18M6 18L18 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type Props = {
  kind: "video" | "image";
  src: string;
  /** image only: responsive sources */
  srcSet?: string;
  sizes?: string;
  alt?: string;
  caption: string;
  radius?: number;
  ratio?: number;
  /** inline background behind the media while it loads */
  background?: string;
  /** the first image on the page: load it straight away */
  priority?: boolean;
};

export default function ExpandMedia({
  kind,
  src,
  srcSet,
  sizes,
  alt = "",
  caption,
  radius = 12,
  ratio = 4 / 3,
  background = "rgb(236, 236, 236)",
  priority,
}: Props) {
  const full = isImage(kind) ? largest(src, srcSet) : src;
  const isVideo = kind === "video";
  const inlineRef = useRef<HTMLVideoElement>(null);
  const near = useNear(inlineRef);
  const bigRef = useRef<HTMLVideoElement>(null);
  const ovRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const scrollY = useRef(0);
  const [ar, setAr] = useState(ratio);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [touch, setTouch] = useState(false);
  const [vp, setVp] = useState({ w: 1200, h: 800 });

  useEffect(() => {
    const read = () => {
      setVp({ w: window.innerWidth, h: window.innerHeight });
      setTouch(window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 768);
    };
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, []);

  /* the inline video plays while it's on screen and pauses when it isn't; iPhones need muted set by hand,
     and if the phone still blocks autoplay (Low Power Mode) the first tap or scroll starts it */
  useEffect(() => {
    const v = inlineRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    let visible = false;
    const play = () => {
      if (!visible) return;
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible) play();
        else v.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    // an iPhone drops the frames of a video far off screen and shows it black until they are back: from half a screen
    // away it is see-through (its box shows) until it is really playing again
    let cancel = () => {};
    const far = new IntersectionObserver(
      ([e]) => {
        cancel();
        if (!e.isIntersecting) v.style.opacity = "0";
        else cancel = onFirstFrame(v, () => (v.style.opacity = ""));
      },
      { rootMargin: "50% 0px" },
    );
    far.observe(v);
    const nudge = () => {
      if (v.paused) play();
    };
    window.addEventListener("touchstart", nudge, { passive: true });
    window.addEventListener("scroll", nudge, { passive: true });
    document.addEventListener("visibilitychange", nudge);
    return () => {
      io.disconnect();
      far.disconnect();
      cancel();
      v.style.opacity = "";
      window.removeEventListener("touchstart", nudge);
      window.removeEventListener("scroll", nudge);
      document.removeEventListener("visibilitychange", nudge);
    };
  }, [src]);

  const openIt = () => {
    if (open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    setHover(false);
    setOpen(true);
  };
  const close = () => {
    const big = bigRef.current;
    const small = inlineRef.current;
    if (big && small) {
      try {
        small.currentTime = big.currentTime;
      } catch {}
    }
    setOpen(false);
  };

  // scroll lock, keyboard, wheel guard
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    scrollY.current = window.scrollY;
    const prev = { position: body.style.position, top: body.style.top, width: body.style.width, overflow: body.style.overflow };
    body.style.position = "fixed";
    body.style.top = "-" + scrollY.current + "px";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const ov = ovRef.current;
    const stop = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
    };
    if (ov) ov.addEventListener("wheel", stop, { passive: false });
    const t = setTimeout(() => closeRef.current && closeRef.current.focus({ preventScroll: true }), 60);
    return () => {
      clearTimeout(t);
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.width = prev.width;
      body.style.overflow = prev.overflow;
      window.scrollTo(0, scrollY.current);
      window.removeEventListener("keydown", onKey);
      if (ov) ov.removeEventListener("wheel", stop);
    };
  }, [open]);

  const syncBig = () => {
    const big = bigRef.current;
    const small = inlineRef.current;
    if (!big) return;
    try {
      if (small) big.currentTime = small.currentTime;
      const p = big.play();
      if (p && p.catch) p.catch(() => {});
    } catch {}
  };

  // as large as the screen allows, keeping the media's own ratio
  const margin = touch ? 10 : 20;
  const bw = Math.max(1, Math.min(vp.w - margin * 2, (vp.h - margin * 2) * ar));
  const bh = bw / ar;
  const spaceBelow = (vp.h - bh) / 2;
  const captionOutside = spaceBelow >= 46;

  const viewer =
    typeof document !== "undefined"
      ? createPortal(
          <AnimatePresence onExitComplete={() => lastFocus.current?.focus?.({ preventScroll: true })}>
            {open && (
              <motion.div
                key="lightbox"
                ref={ovRef}
                role="dialog"
                aria-modal="true"
                aria-label={caption}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                onClick={(e) => {
                  if (e.target === e.currentTarget) close();
                }}
                style={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  width: "100vw",
                  height: "100dvh",
                  background: BACKDROP,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  zIndex: 100000,
                  overflow: "hidden",
                }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.2 } }}
                  transition={SPRING}
                  drag={touch ? "y" : false}
                  dragConstraints={{ top: 0, bottom: 0 }}
                  dragElastic={0.35}
                  onDragEnd={(e, info) => {
                    if (Math.abs(info.offset.y) > 100 || Math.abs(info.velocity.y) > 500) close();
                  }}
                  style={{
                    position: "relative",
                    width: bw,
                    height: bh,
                    borderRadius: 10,
                    overflow: "hidden",
                    background: "#1a1a1a",
                    touchAction: touch ? "none" : "auto",
                    cursor: touch ? "grab" : "auto",
                  }}
                >
                  {isVideo ? (
                    <video
                      ref={bigRef}
                      src={src}
                      muted
                      loop
                      playsInline
                      autoPlay
                      preload="auto"
                      onLoadedMetadata={syncBig}
                      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block", pointerEvents: "none" }}
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      {...optimized(full, "100vw")}
                      alt={alt}
                      draggable={false}
                      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block", pointerEvents: "none" }}
                    />
                  )}
                </motion.div>
                <motion.button
                  ref={closeRef}
                  type="button"
                  aria-label="Close"
                  onClick={close}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { delay: 0.1 } }}
                  whileHover={{ backgroundColor: BTN_HOVER }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    ...resetBtn,
                    position: "absolute",
                    top: 20,
                    right: 20,
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    background: BTN,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    cursor: "pointer",
                    zIndex: 2,
                  }}
                >
                  <CloseIcon />
                </motion.button>
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.3 } }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  style={{
                    position: "absolute",
                    left: 16,
                    right: 16,
                    bottom: captionOutside ? Math.max(10, spaceBelow - 40) : spaceBelow + 14,
                    display: "flex",
                    justifyContent: "center",
                    pointerEvents: "none",
                  }}
                >
                  <div
                    style={{
                      textAlign: "center",
                      fontFamily: MONO,
                      fontVariationSettings: "normal",
                      fontSize: 12,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "rgba(255, 255, 255, 0.9)",
                      lineHeight: 1.5,
                      ...(captionOutside
                        ? {}
                        : {
                            padding: "6px 12px",
                            borderRadius: 100,
                            background: "rgba(12, 12, 12, 0.62)",
                            backdropFilter: "blur(10px)",
                            WebkitBackdropFilter: "blur(10px)",
                          }),
                    }}
                  >
                    {caption}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )
      : null;

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <div
        onClick={openIt}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHover(true);
        }}
        onPointerLeave={() => setHover(false)}
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: String(ar),
          borderRadius: radius,
          overflow: "hidden",
          background,
          cursor: "pointer",
          userSelect: "none",
        }}
      >
        {isVideo ? (
          <video
            ref={inlineRef}
            src={near ? src : undefined}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            onLoadedMetadata={(e) => {
              const v = e.currentTarget;
              if (v.videoWidth && v.videoHeight) setAr(v.videoWidth / v.videoHeight);
            }}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block", pointerEvents: "none" }}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            {...optimized(full, sizes || "(max-width: 1104px) 100vw, 1024px")}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            alt={alt}
            draggable={false}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block", pointerEvents: "none" }}
          />
        )}
        <motion.div
          animate={{ opacity: hover ? 1 : 0, transition: { duration: 0.2 } }}
          initial={false}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "transparent",
            opacity: 0,
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "flex-end",
            padding: 14,
            boxSizing: "border-box",
          }}
        >
          <motion.button
            type="button"
            aria-label={(isVideo ? "Expand video: " : "Expand image: ") + caption}
            onClick={(e) => {
              e.stopPropagation();
              openIt();
            }}
            onFocus={() => setHover(true)}
            onBlur={() => setHover(false)}
            whileHover={{ backgroundColor: BTN_HOVER, transition: { duration: 0.2 } }}
            style={{
              ...resetBtn,
              position: "relative",
              width: 48,
              height: 48,
              backgroundColor: BTN,
              borderRadius: 100,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            <ExpandIcon />
          </motion.button>
        </motion.div>
      </div>
      {viewer}
    </div>
  );
}
