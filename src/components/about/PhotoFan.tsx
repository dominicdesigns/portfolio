/* eslint-disable */
// @ts-nocheck
"use client"
import * as React from "react"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { useTap, controlsBottom } from "@/lib/tap"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-shim"
import { motion, AnimatePresence, useMotionValue, animate as animateMV } from "framer-motion"

// Three photos for the About intro.
//  Desktop · Fan: the Plutofolio "Photo about-me card" (592 x 254 at 150px photos; Photo width scales it all).
//    Hovering a print grows its photo 150 -> 160px wide; side prints also straighten. Spring: bounce 0.2, 0.4s.
//  Desktop · Side by side: three prints in a row with the Personal Photos hover (lift + tilt, others dim).
//    Click opens the photo in a viewer (same fly-out as Personal Photos) with - / + zoom and x to close.
//  Mobile (tablet + phone): full width x 204 fan, 120px photos, no hover, no viewer.
// Prints use the Personal Photos skin: themed mat, soft shadow, rounded photo, no caption.

const INK = "var(--token-769b2b36-b762-451a-9ad9-f333c17dfad0, rgb(26, 26, 26))"
const MAT = "var(--token-5fbe4e9b-0fcd-4fae-9a6b-902ca1f1dae5, rgb(255, 255, 255))"
const PAGE = "var(--token-65ac7e4a-93a6-4de3-9f03-297e4e15bbe4, rgb(252, 252, 252))"
const LINE = "var(--token-b70bda9a-0083-45a7-9cd0-4fff271102b2, rgb(230, 230, 230))"
const MONO = 'ui-monospace, "SF Mono", "JetBrains Mono", Menlo, monospace'
const SHADOW = "0 1px 2px rgba(0,0,0,0.05), 0 10px 24px -8px rgba(0,0,0,0.10)"
const SHADOW_UP = "0 2px 4px rgba(0,0,0,0.05), 0 22px 40px -12px rgba(0,0,0,0.18)"
const SHADOW_FLY_START = "0 6px 16px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.05)"
const SHADOW_FLY_END = "0 30px 80px rgba(0,0,0,0.16), 0 8px 24px rgba(0,0,0,0.08)"
const T = { type: "spring", bounce: 0.2, duration: 0.4 } as const // Plutofolio fan
const SPRING = { type: "spring", stiffness: 320, damping: 28, mass: 0.8 } as const // Personal Photos hover
const EASE = [0.32, 0.72, 0, 1] as const
const FLY_OPEN = { type: "tween", duration: 0.62, ease: EASE } as const
const FLY_CLOSE = { type: "tween", duration: 0.5, ease: EASE } as const
const ZOOM_T = { type: "spring", stiffness: 260, damping: 32, mass: 1 } as const // no overshoot; keeps momentum when +/- is clicked quickly
const ZOOMS = [1, 1.5, 2, 3]
const resetBtn: React.CSSProperties = { border: "none", margin: 0, padding: 0, font: "inherit", color: "inherit", textAlign: "left", display: "block", WebkitTapHighlightColor: "transparent" }

const IMG = (h: string, w: number, hh: number) => "/images/about/" + h + "?width=" + w + "&height=" + hh
const DEFAULTS = [
    IMG("4L3UUo8cPwhEMBBmnOTGCLinF4.jpg", 2681, 4021),
    IMG("jOjSo35I6zWBfANhbwX03QEys.jpg", 1365, 2048),
    IMG("MmflXWq6KmvNCXxMKcP6VobgHs.jpg", 3005, 4000),
]
const isFramerImage = (s: string) => /^\/images\/about\//.test(s)
const sized = (s: string, max: number) => (isFramerImage(s) ? s.split("?")[0].replace(/\.jpg$/, "-" + ([640, 1024, 2048].find((x) => x >= max) || 2048) + ".jpg") : s)

const AR = 0.7419354838709677 // photo width / height, as in the template
const PAD = 6 // mat, same as the template so sizes match exactly
const RADIUS = 10
const IMG_RADIUS = 4
const GAP = 16 // side by side

type Img = string | { src?: string; alt?: string } | undefined
const srcOf = (v: Img, i: number) => (typeof v === "string" ? v : v && v.src) || DEFAULTS[i]
const altOf = (v: Img, fallback: string) => (v && typeof v === "object" && v.alt) || fallback
type Rect = { x: number; y: number; w: number; h: number; rot: number; r: number }

interface Props {
    left?: Img
    middle?: Img
    right?: Img
    variant?: "desktop" | "mobile"
    layout?: "fan" | "row"
    middleFront?: boolean
    photoWidth?: number
    style?: React.CSSProperties
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerDisableUnlink
 */
export default function PhotoFan(props: Props) {
    const { left, middle, right, variant = "desktop", layout = "fan", middleFront = false, photoWidth = 150, style } = props
    const mobile = variant === "mobile"
    const row = !mobile && layout === "row"
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = useRef<HTMLDivElement>(null)
    const [w, setW] = useState(mobile ? 335 : 592)
    useLayoutEffect(() => {
        const el = rootRef.current
        if (!el) return
        const read = () => setW(el.offsetWidth || 592)
        read()
        if (typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver(read)
        ro.observe(el)
        return () => ro.disconnect()
    }, [])

    const [hover, setHover] = useState<number | null>(null)
    const photos = [left, middle, right]
    const labels = ["Photo left", "Photo middle", "Photo right"]
    const srcs = photos.map((p, i) => srcOf(p, i))
    const alts = photos.map((p, i) => altOf(p, labels[i]))

    // ------------------------------------------------------------ viewer (side by side only)
    const [open, setOpen] = useState<number | null>(null)
    const [hidden, setHidden] = useState<number | null>(null)
    const [, force] = useState(0)
    const imgRefs = useRef<(HTMLDivElement | null)[]>([])
    const rots = useRef<number[]>([0, 0, 0])
    const fromRef = useRef<Rect | null>(null)
    const lastFocus = useRef<HTMLElement | null>(null)
    const closeRef = useRef<HTMLButtonElement>(null)
    const ovRef = useRef<HTMLDivElement>(null)
    const scrollShift = useMotionValue(0)
    const scrollAtClose = useRef(0)
    const [closing, setClosing] = useState(false)
    const [hiLoaded, setHiLoaded] = useState<Record<number, boolean>>({})
    const [zoom, setZoom] = useState(1)
    const zoomRef = useRef(1)
    const panX = useMotionValue(0)
    const panY = useMotionValue(0)
    const downAt = useRef<{ x: number; y: number } | null>(null)

    const measure = (i: number): Rect | null => {
        const el = imgRefs.current[i]
        if (!el) return null
        const b = el.getBoundingClientRect()
        // the print may be mid-hover (scaled + tilted): read its live transform so the flight starts exactly where it is
        let sc = 1
        let rot = rots.current[i] || 0
        const card = el.closest("button") as HTMLElement | null
        if (card && typeof DOMMatrix !== "undefined") {
            const m = new DOMMatrix(getComputedStyle(card).transform)
            sc = Math.hypot(m.a, m.b) || 1
            rot = (Math.atan2(m.b, m.a) * 180) / Math.PI
        }
        const ww = el.offsetWidth * sc
        const hh = el.offsetHeight * sc
        return { x: b.left + b.width / 2 - ww / 2, y: b.top + b.height / 2 - hh / 2, w: ww, h: hh, rot, r: IMG_RADIUS * sc }
    }
    const target = (i: number): Rect => {
        const vw = typeof window !== "undefined" ? window.innerWidth : 1200
        const vh = typeof window !== "undefined" ? window.innerHeight : 800
        const ar = 0.8 // same 4:5 frame as the prints, so the photo never re-crops while it flies
        const maxW = vw * (vw < 600 ? 0.9 : 0.78)
        const maxH = vh * (vw < 600 ? 0.68 : 0.76)
        let ww = maxW
        let hh = ww / ar
        if (hh > maxH) {
            hh = maxH
            ww = hh * ar
        }
        return { x: (vw - ww) / 2, y: (vh - hh) / 2, w: ww, h: hh, rot: 0, r: 10 }
    }
    const panLimit = (z: number) => {
        const t = open !== null ? target(open) : { w: 0, h: 0 }
        return { x: (t.w * (z - 1)) / 2, y: (t.h * (z - 1)) / 2 }
    }
    const setZoomTo = (z: number) => {
        zoomRef.current = z
        setZoom(z)
        const l = panLimit(z)
        animateMV(panX, Math.max(-l.x, Math.min(l.x, panX.get())), ZOOM_T)
        animateMV(panY, Math.max(-l.y, Math.min(l.y, panY.get())), ZOOM_T)
    }
    const zoomBy = (d: number) => {
        const k = ZOOMS.indexOf(zoomRef.current)
        const next = ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, (k < 0 ? 0 : k) + d))]
        if (next !== zoomRef.current) setZoomTo(next)
    }
    const openAt = (i: number) => {
        if (isCanvas) return
        lastFocus.current = typeof document !== "undefined" ? (document.activeElement as HTMLElement) : null
        fromRef.current = measure(i)
        scrollShift.set(0)
        setClosing(false)
        setHover(null)
        setHidden(i)
        setOpen(i)
        zoomRef.current = 1
        setZoom(1)
        panX.set(0)
        panY.set(0)
    }
    const close = () => {
        if (open === null) return
        fromRef.current = measure(open)
        scrollAtClose.current = window.scrollY
        scrollShift.set(0)
        setClosing(true)
        setHover(null)
        zoomRef.current = 1 // the exit animation brings zoom and pan back to 1 / 0 together with the flight
        setOpen(null)
    }
    const onTap = useTap()
    useEffect(() => {
        if (open === null) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close()
            else if (e.key === "+" || e.key === "=") zoomBy(1)
            else if (e.key === "-" || e.key === "_") zoomBy(-1)
        }
        const onResize = () => force((x) => x + 1)
        const html = document.documentElement
        const prev = html.style.overflow
        const prevGutter = (html.style as any).scrollbarGutter
        if (window.innerWidth > html.clientWidth) (html.style as any).scrollbarGutter = "stable" // keep the page from shifting when the scrollbar hides
        html.style.overflow = "hidden"
        window.addEventListener("keydown", onKey)
        window.addEventListener("resize", onResize)
        const ov = ovRef.current
        const stop = (e: Event) => { e.preventDefault(); e.stopPropagation() }
        if (ov) {
            ov.addEventListener("wheel", stop, { passive: false })
            ov.addEventListener("touchmove", stop, { passive: false })
        }
        const t = setTimeout(() => closeRef.current && closeRef.current.focus({ preventScroll: true } as any), 60)
        return () => {
            clearTimeout(t)
            html.style.overflow = prev
            ;(html.style as any).scrollbarGutter = prevGutter
            window.removeEventListener("keydown", onKey)
            window.removeEventListener("resize", onResize)
            if (ov) {
                ov.removeEventListener("wheel", stop)
                ov.removeEventListener("touchmove", stop)
            }
        }
    }, [open])
    useEffect(() => {
        if (!closing) return
        const onScroll = () => scrollShift.set(scrollAtClose.current - window.scrollY)
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [closing])

    const photo = (i: number, size: number) => (
        <div
            ref={(el) => { imgRefs.current[i] = el }}
            style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: IMG_RADIUS, background: "color-mix(in srgb, " + INK + " 8%, " + MAT + ")", opacity: hidden === i ? 0 : 1 }}
        >
            <img src={sized(srcs[i], size)} alt={alts[i]} decoding="async" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block", pointerEvents: "none" }} />
        </div>
    )

    // ------------------------------------------------------------ side by side (Personal Photos hover)
    if (row) {
        const cw = (w - GAP * 2) / 3
        // No padding: the box is exactly the prints, so the gaps set in Framer are the real distances (hover lift overflows).
        const body = (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: GAP }}>
                {photos.map((_, i) => {
                    const on = hover === i
                    const dim = hover !== null && !on
                    const rot = on ? (i % 2 ? 1.6 : -1.6) : 0
                    rots.current[i] = rot
                    return (
                        <motion.button
                            key={i}
                            type="button"
                            aria-label={"Open photo: " + alts[i]}
                            onClick={() => openAt(i)}
                            onPointerEnter={(e) => { if (e.pointerType === "mouse") setHover(i) }}
                            onPointerLeave={(e) => { if (e.pointerType === "mouse") setHover((h) => (h === i ? null : h)) }}
                            initial={false}
                            animate={{ y: on ? -10 : 0, scale: on ? 1.045 : dim ? 0.975 : 1, rotate: rot, opacity: dim ? 0.55 : 1 }}
                            transition={SPRING}
                            style={{ ...resetBtn, position: "relative", zIndex: on ? 2 : 1, background: MAT, padding: PAD, borderRadius: RADIUS, boxShadow: on ? SHADOW_UP : SHADOW, cursor: isCanvas ? "default" : "zoom-in" }}
                        >
                            <div style={{ aspectRatio: "4 / 5" }}>{photo(i, Math.min(1024, Math.round(cw * 2)))}</div>
                        </motion.button>
                    )
                })}
            </div>
        )

        // The flying photo sits at its final size and is moved with transforms only (GPU, no relayout per frame).
        // Thumbnail and viewer share the 4:5 frame, so one uniform scale maps one onto the other.
        const T0 = open !== null ? target(open) : { x: 0, y: 0, w: 1, h: 1, rot: 0, r: 10 }
        const flyFrom = (f: Rect) => {
            const sc = f.w / T0.w
            return { x: f.x + f.w / 2 - (T0.x + T0.w / 2), y: f.y + f.h / 2 - (T0.y + T0.h / 2), scale: sc, rotate: f.rot, borderRadius: f.r / sc }
        }
        const roundBtn = (off: boolean): React.CSSProperties => ({ ...resetBtn, pointerEvents: off ? "none" : "auto", width: 40, height: 40, borderRadius: 999, background: MAT, border: "1px solid " + LINE, boxShadow: SHADOW, color: INK, cursor: "pointer", opacity: off ? 0.4 : 1, display: "flex", alignItems: "center", justifyContent: "center", transition: "opacity .2s ease" })
        const viewer =
            typeof document !== "undefined" && !isCanvas
                ? createPortal(
                      <AnimatePresence onExitComplete={() => { setClosing(false); scrollShift.set(0); setHidden(null); lastFocus.current && lastFocus.current.focus && lastFocus.current.focus({ preventScroll: true } as any) }}>
                          {open !== null && (
                              <motion.div key="viewer" ref={ovRef} data-lenis-prevent="" role="dialog" aria-modal="true" aria-label={alts[open]} style={{ position: "fixed", inset: 0, zIndex: 9999 }}>
                                  <motion.div
                                      initial={{ opacity: 0 }}
                                      animate={{ opacity: 1 }}
                                      exit={{ opacity: 0 }}
                                      transition={{ duration: 0.5, ease: EASE }}
                                      onClick={close}
                                      style={{ position: "absolute", inset: 0, background: "color-mix(in srgb, " + PAGE + " 90%, transparent)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", willChange: "opacity" }}
                                  />
                                  <motion.div style={{ position: "absolute", inset: 0, y: scrollShift, pointerEvents: "none" }}>
                                      <motion.div
                                          variants={{ exit: () => ({ ...flyFrom(fromRef.current || T0), boxShadow: SHADOW_FLY_START, transition: FLY_CLOSE }) }}
                                          initial={{ ...flyFrom(fromRef.current || T0), boxShadow: SHADOW_FLY_START }}
                                          animate={{ x: 0, y: 0, scale: 1, rotate: 0, borderRadius: T0.r, boxShadow: SHADOW_FLY_END }}
                                          exit="exit"
                                          transition={FLY_OPEN}
                                          onPointerDown={(e) => { downAt.current = { x: e.clientX, y: e.clientY } }}
                                          onClick={(e) => {
                                              // a click on the photo zooms in one step (back to 100% at the largest); a drag to pan is not a click
                                              const d = downAt.current
                                              downAt.current = null
                                              if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) return
                                              e.stopPropagation()
                                              if (zoomRef.current >= ZOOMS[ZOOMS.length - 1]) setZoomTo(1)
                                              else zoomBy(1)
                                          }}
                                          style={{ position: "fixed", left: T0.x, top: T0.y, width: T0.w, height: T0.h, overflow: "hidden", background: "transparent", cursor: zoom >= ZOOMS[ZOOMS.length - 1] ? "zoom-out" : "zoom-in", pointerEvents: "auto", willChange: "transform", transformOrigin: "50% 50%", isolation: "isolate", WebkitMaskImage: "-webkit-radial-gradient(white, black)" }}
                                      >
                                          <motion.div
                                              drag={zoom > 1}
                                              dragConstraints={{ left: -panLimit(zoom).x, right: panLimit(zoom).x, top: -panLimit(zoom).y, bottom: panLimit(zoom).y }}
                                              dragElastic={0}
                                              dragMomentum={false}
                                              animate={{ scale: zoom }}
                                              exit={{ scale: 1, x: 0, y: 0, transition: FLY_CLOSE }}
                                              transition={ZOOM_T}
                                              style={{ position: "absolute", inset: -2, x: panX, y: panY, touchAction: zoom > 1 ? "none" : "auto", cursor: "inherit" }}
                                          >
                                              <img src={sized(srcs[open], 1024)} alt="" aria-hidden="true" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                                              <motion.img
                                                  key={open}
                                                  src={sized(srcs[open], 2048)}
                                                  alt={alts[open]}
                                                  decoding="async"
                                                  draggable={false}
                                                  onLoad={() => setHiLoaded((m) => (m[open] ? m : { ...m, [open]: true }))}
                                                  initial={{ opacity: 0 }}
                                                  animate={{ opacity: hiLoaded[open] ? 1 : 0 }}
                                                  transition={{ duration: 0.4, ease: EASE }}
                                                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                                              />
                                          </motion.div>
                                      </motion.div>
                                  </motion.div>
                                  <motion.div
                                      initial={{ opacity: 0, y: -6 }}
                                      animate={{ opacity: 1, y: 0, transition: { delay: 0.32, duration: 0.4, ease: EASE } }}
                                      exit={{ opacity: 0, transition: { duration: 0.12 } }}
                                      style={{ position: "fixed", top: 24, right: 24 }}
                                  >
                                      <button ref={closeRef} type="button" aria-label="Close" {...onTap(close)} style={roundBtn(false)}>
                                          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 3.5l7 7M10.5 3.5l-7 7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                                      </button>
                                  </motion.div>
                                  <motion.div
                                      initial={{ opacity: 0, y: 6 }}
                                      animate={{ opacity: 1, y: 0, transition: { delay: 0.38, duration: 0.4, ease: EASE } }}
                                      exit={{ opacity: 0, transition: { duration: 0.12 } }}
                                      style={{ position: "fixed", left: 0, right: 0, bottom: controlsBottom(24), display: "flex", justifyContent: "center", alignItems: "center", gap: 16, pointerEvents: "none" }}
                                  >
                                      <button type="button" aria-label="Zoom out" disabled={zoom <= 1} {...onTap(() => zoomBy(-1))} style={roundBtn(zoom <= 1)}>
                                          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7h8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                                      </button>
                                      <div aria-live="polite" style={{ minWidth: 56, textAlign: "center", fontFamily: MONO, fontSize: 12, letterSpacing: "0.08em", color: INK, fontVariantNumeric: "tabular-nums" }}>{Math.round(zoom * 100)}%</div>
                                      <button type="button" aria-label="Zoom in" disabled={zoom >= ZOOMS[ZOOMS.length - 1]} {...onTap(() => zoomBy(1))} style={roundBtn(zoom >= ZOOMS[ZOOMS.length - 1])}>
                                          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 3v8M3 7h8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                                      </button>
                                  </motion.div>
                              </motion.div>
                          )}
                      </AnimatePresence>,
                      document.body
                  )
                : null

        return (
            <div ref={rootRef} style={{ position: "relative", width: "100%", ...style }}>
                {body}
                {viewer}
            </div>
        )
    }

    // ------------------------------------------------------------ fan (Plutofolio)
    const k = mobile ? 1 : Math.max(60, photoWidth) / 150 // desktop scale vs the template (150px photos)
    const H0 = mobile ? 204 : 254 * k // template frame height
    const place = (i: number, on: boolean) => {
        const pw = mobile ? 120 : (on ? 160 : 150) * k
        const cw = pw + PAD * 2
        const ch = pw / AR + PAD * 2
        if (mobile) {
            if (i === 1) return { x: w / 2 - cw / 2, y: H0 / 2 - ch / 2, cw, ch, rot: 0 }
            const cy = H0 * 0.54
            return { x: i === 0 ? 17 : w - 17 - cw, y: cy - ch / 2, cw, ch, rot: i === 0 ? -12 : 12 }
        }
        if (i === 1) return { x: 152 * k, y: 7 * k, cw, ch, rot: 0 }
        const cy = H0 * 0.51
        const x = i === 0 ? 20 * k : 592 * k - 155 * k - cw // template frame is 592 wide (scaled); print 3 is anchored to its right
        return { x, y: cy - ch / 2, cw, ch, rot: on ? 0 : i === 0 ? -12 : 12 }
    }
    // Trim the template frame to the prints at rest (tilted corners included), so the box hugs the photos and
    // the spacing above and below is exactly the gap set in Framer. Relative positions stay the template's.
    const rest = [0, 1, 2].map((i) => place(i, false))
    const ext = rest.map((b) => {
        const a = (Math.abs(b.rot) * Math.PI) / 180
        const half = (b.ch / 2) * Math.cos(a) + (b.cw / 2) * Math.sin(a)
        const cy = b.y + b.ch / 2
        return [cy - half, cy + half]
    })
    const top = Math.min(...ext.map((e) => e[0]))
    const H = Math.ceil(Math.max(...ext.map((e) => e[1])) - top)
    const box = (i: number) => {
        const b = place(i, !mobile && hover === i)
        return { ...b, y: b.y - top }
    }

    return (
        <div ref={rootRef} style={{ position: "relative", width: "100%", height: H, ...style }}>
            {photos.map((_, i) => {
                const b = box(i)
                return (
                    <motion.div
                        key={i}
                        onMouseEnter={mobile ? undefined : () => setHover(i)}
                        onMouseLeave={mobile ? undefined : () => setHover((h) => (h === i ? null : h))}
                        initial={false}
                        animate={{ left: b.x, top: b.y, width: b.cw, height: b.ch, rotate: b.rot }}
                        transition={T}
                        style={{ position: "absolute", zIndex: i === 1 ? (middleFront ? 3 : 2) : i === 0 ? 1 : middleFront ? 2 : 3, padding: PAD, boxSizing: "border-box", background: MAT, borderRadius: RADIUS, boxShadow: SHADOW, willChange: "transform" }}
                    >
                        {photo(i, 640)}
                    </motion.div>
                )
            })}
        </div>
    )
}

PhotoFan.displayName = "Photo about-me card"

addPropertyControls(PhotoFan, {
    variant: { type: ControlType.Enum, title: "Variant", options: ["desktop", "mobile"], optionTitles: ["Desktop", "Mobile"], defaultValue: "desktop", displaySegmentedControl: true, description: "Mobile: 204 tall fan, full width, no hover (tablet + phone)." },
    layout: { type: ControlType.Enum, title: "Layout", options: ["fan", "row"], optionTitles: ["Fan", "Side by side"], defaultValue: "fan", displaySegmentedControl: true, hidden: (p: any) => p.variant === "mobile", description: "Side by side: Personal Photos hover, click to open with zoom." },
    photoWidth: { type: ControlType.Number, title: "Photo width", defaultValue: 150, min: 80, max: 240, step: 2, unit: "px", displayStepper: true, hidden: (p: any) => p.variant === "mobile" || p.layout === "row", description: "Fan size. Template: 150 (grows to 160 on hover). Spacing and height scale with it, so 150 is 592 wide, 180 is 710 wide." },
    middleFront: { type: ControlType.Boolean, title: "Middle in front", defaultValue: false, enabledTitle: "Yes", disabledTitle: "No", hidden: (p: any) => p.variant !== "mobile" && p.layout === "row", description: "Off: the right photo overlaps the middle one, as in the template." },
    left: { type: ControlType.ResponsiveImage, title: "Left photo" },
    middle: { type: ControlType.ResponsiveImage, title: "Middle photo" },
    right: { type: ControlType.ResponsiveImage, title: "Right photo" },
})
