/* eslint-disable */
// @ts-nocheck
"use client"
import * as React from "react"
import { useEffect, useLayoutEffect, useRef, useState, useMemo } from "react"
import { createPortal } from "react-dom"
import { useTap, controlsBottom } from "@/lib/tap"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-shim"
import { motion, AnimatePresence, useMotionValue, animate as animateMV } from "framer-motion"

type Photo = { src: string; caption: string; ar: number }
const IMG = (h: string, w: number, hh: number) => "/images/about/" + h + "?width=" + w + "&height=" + hh
const isFramerImage = (src: string) => /^\/images\/about\//.test(src)
const sizedSrc = (src: string, max: number) => (isFramerImage(src) ? src.split("?")[0].replace(/\.jpg$/, "-" + ([640, 1024, 2048].find((x) => x >= max) || 2048) + ".jpg") : src)
const parseAR = (src: string, fallback = 0.75) => {
    const m = src.match(/width=(\d+)/)
    const k = src.match(/height=(\d+)/)
    return m && k && +k[1] > 0 ? +m[1] / +k[1] : fallback
}
const DEFAULTS: Photo[] = [
    { src: IMG("4L3UUo8cPwhEMBBmnOTGCLinF4.jpg", 2681, 4021), caption: "New York", ar: 2681 / 4021 },
    { src: IMG("46gB9gQQPE1Sh9zG1sU7tBig4Xo.jpg", 3024, 4032), caption: "Manhattan Bridge", ar: 0.75 },
    { src: IMG("g1fwdAChQbkLjkbb3ZuSxSFM8ww.jpg", 3024, 4032), caption: "Alpine lake", ar: 0.75 },
    { src: IMG("Plkj2H3NcWMgnsVvCNciWKBCQM.jpg", 2925, 4032), caption: "Florence", ar: 2925 / 4032 },
]
const INK = "var(--token-769b2b36-b762-451a-9ad9-f333c17dfad0, rgb(26, 26, 26))"
const MUTED = "var(--token-80a5c892-ed04-4b2e-a4af-83b00717f2e1, rgb(120, 120, 120))"
const MAT = "var(--token-5fbe4e9b-0fcd-4fae-9a6b-902ca1f1dae5, rgb(255, 255, 255))"
const PAGE = "var(--token-65ac7e4a-93a6-4de3-9f03-297e4e15bbe4, rgb(252, 252, 252))"
const LINE = "var(--token-b70bda9a-0083-45a7-9cd0-4fff271102b2, rgb(230, 230, 230))"
const MONO = 'ui-monospace, "SF Mono", "JetBrains Mono", Menlo, monospace'
const SANS = '"Inter Display", "Inter", system-ui, sans-serif'
const SHADOW = "0 1px 2px rgba(0,0,0,0.05), 0 10px 24px -8px rgba(0,0,0,0.10)"
const SHADOW_UP = "0 2px 4px rgba(0,0,0,0.05), 0 22px 40px -12px rgba(0,0,0,0.18)"
const SPRING = { type: "spring", stiffness: 320, damping: 28, mass: 0.8 } as const
const EASE = [0.32, 0.72, 0, 1] as const
const FLY_OPEN = { type: "tween", duration: 0.62, ease: EASE } as const
const FLY_CLOSE = { type: "tween", duration: 0.5, ease: EASE } as const
const SHADOW_FLY_START = "0 6px 16px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.05)"
const SHADOW_FLY_END = "0 30px 80px rgba(0,0,0,0.16), 0 8px 24px rgba(0,0,0,0.08)"
const pad2 = (n: number) => String(n).padStart(2, "0")
const resetBtn: React.CSSProperties = { border: "none", margin: 0, font: "inherit", color: "inherit", textAlign: "left", display: "block", WebkitTapHighlightColor: "transparent" }

type Rect = { x: number; y: number; w: number; h: number; rot: number; r: number }
const toStyle = (r: Rect) => ({ left: r.x, top: r.y, width: r.w, height: r.h, rotate: r.rot, borderRadius: r.r })

interface Props {
    items?: any[]
    layout?: "strip" | "pile" | "accordion"
    bottom?: number
    numbers?: boolean
    stack?: boolean
    hoverStyle?: "tilt" | "zoom" | "none"
    expand?: boolean
    zoomViewer?: boolean
    style?: React.CSSProperties
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function PersonalPhotos(props: Props) {
    const { items, layout = "strip", bottom = 36, numbers = true, stack = false, hoverStyle = "tilt", expand = true, zoomViewer = false, style } = props
    const photos: Photo[] = useMemo(() => {
        const v = (items || []).filter((p: any) => p && p.image && (typeof p.image === "string" || p.image.src))
        if (!v.length) return DEFAULTS
        return v.map((p: any, i: number) => {
            const src = typeof p.image === "string" ? p.image : p.image.src
            return { src, caption: (p.caption || "").trim() || "Photo " + (i + 1), ar: parseAR(src) }
        })
    }, [items])
    const n = photos.length
    const zoomMode = zoomViewer || n === 1
    const isCanvas = RenderTarget.current() === RenderTarget.canvas

    const rootRef = useRef<HTMLDivElement>(null)
    const [w, setW] = useState(608)
    useLayoutEffect(() => {
        const el = rootRef.current
        if (!el) return
        const read = () => setW(el.offsetWidth || 608)
        read()
        if (typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver(read)
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    const u = Math.max(0.55, Math.min(1.2, w / 608))

    const [hover, setHover] = useState<number | null>(null)
    const [rootHover, setRootHover] = useState(false)
    const [touchPick, setTouchPick] = useState<number | null>(null)
    const [open, setOpen] = useState<number | null>(null)
    const [hidden, setHidden] = useState<number | null>(null)
    const [, force] = useState(0)
    const imgRefs = useRef<(HTMLDivElement | null)[]>([])
    const rots = useRef<number[]>([])
    const fromRef = useRef<Rect | null>(null)
    const hoverNone = useRef(false)
    const lastFocus = useRef<HTMLElement | null>(null)
    const backRef = useRef<HTMLButtonElement>(null)
    const ovRef = useRef<HTMLDivElement>(null)
    // While the photo flies back to its thumbnail, the page may scroll (scroll lock is released on close).
    // scrollShift moves the flying photo with the page so it lands on the thumbnail instead of hanging in place.
    const scrollShift = useMotionValue(0)
    // single photo: the viewer offers zoom in / out instead of the caption + arrows; drag to look around when zoomed
    const ZOOMS = [1, 1.5, 2, 3]
    const [zoom, setZoom] = useState(1)
    const zoomRef = useRef(1)
    const panX = useMotionValue(0)
    const panY = useMotionValue(0)
    const PAN_T = { duration: 0.35, ease: EASE } as const
    const panLimit = (z: number) => {
        const t = open !== null ? target(open) : { w: 0, h: 0 }
        return { x: (t.w * (z - 1)) / 2, y: (t.h * (z - 1)) / 2 }
    }
    const setZoomTo = (z: number) => {
        zoomRef.current = z
        setZoom(z)
        const l = panLimit(z)
        animateMV(panX, Math.max(-l.x, Math.min(l.x, panX.get())), PAN_T)
        animateMV(panY, Math.max(-l.y, Math.min(l.y, panY.get())), PAN_T)
    }
    const zoomBy = (d: number) => {
        const k = ZOOMS.indexOf(zoomRef.current)
        const next = ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, (k < 0 ? 0 : k) + d))]
        if (next !== zoomRef.current) setZoomTo(next)
    }
    const resetZoom = () => { zoomRef.current = 1; setZoom(1); animateMV(panX, 0, PAN_T); animateMV(panY, 0, PAN_T) }
    const scrollAtClose = useRef(0)
    const [closing, setClosing] = useState(false)
    const [hiLoaded, setHiLoaded] = useState<Record<number, boolean>>({})
    useEffect(() => {
        hoverNone.current = !!(typeof window !== "undefined" && window.matchMedia && window.matchMedia("(hover: none)").matches)
    }, [])

    const imgRadius = layout === "accordion" ? Math.round(10 * u) : Math.max(3, Math.round(4 * u))
    const measure = (i: number): Rect | null => {
        const el = imgRefs.current[i]
        if (!el) return null
        const b = el.getBoundingClientRect()
        const ww = el.offsetWidth
        const hh = el.offsetHeight
        return { x: b.left + b.width / 2 - ww / 2, y: b.top + b.height / 2 - hh / 2, w: ww, h: hh, rot: rots.current[i] || 0, r: imgRadius }
    }
    const target = (i: number): Rect => {
        const vw = typeof window !== "undefined" ? window.innerWidth : 1200
        const vh = typeof window !== "undefined" ? window.innerHeight : 800
        const ar = 0.75 // same 3:4 frame for every photo so the viewer never changes size
        const maxW = vw * (vw < 600 ? 0.9 : 0.78)
        const maxH = vw < 600 ? Math.min(vh * 0.68, vh * 1.04 - 220) : vh * 0.76 // short phones: 16px clear of the arrows
        let ww = maxW
        let hh = ww / ar
        if (hh > maxH) {
            hh = maxH
            ww = hh * ar
        }
        return { x: (vw - ww) / 2, y: (vh - hh) / 2 - vh * 0.02, w: ww, h: hh, rot: 0, r: 10 }
    }
    const openAt = (i: number) => {
        if (isCanvas) return
        lastFocus.current = (typeof document !== "undefined" ? (document.activeElement as HTMLElement) : null)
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
    // a swipe ends with a touch that must not also count as a tap-to-close
    const swipedAt = useRef(0)
    const close = () => {
        if (Date.now() - swipedAt.current < 450) return
        if (open === null) return
        fromRef.current = measure(open)
        setHidden(open) // the photo on screen flies back to its own spot
        scrollAtClose.current = window.scrollY
        scrollShift.set(0)
        setClosing(true)
        setHover(null)
        setRootHover(false)
        resetZoom()
        setOpen(null)
    }
    const step = (d: number) => {
        if (open === null) return
        const j = (open + d + n) % n
        setOpen(j) // the row behind stays as it was: the empty spot only moves on close
        resetZoom()
    }

    const onTap = useTap()

    // keyboard, scroll lock, resize while the viewer is open
    useEffect(() => {
        if (open === null) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close()
            else if (e.key === "ArrowRight") step(1)
            else if (e.key === "ArrowLeft") step(-1)
            else if (zoomMode && (e.key === "+" || e.key === "=")) zoomBy(1)
            else if (zoomMode && (e.key === "-" || e.key === "_")) zoomBy(-1)
        }
        const onResize = () => force((x) => x + 1)
        const html = document.documentElement
        const prev = html.style.overflow
        html.style.overflow = "hidden"
        window.addEventListener("keydown", onKey)
        window.addEventListener("resize", onResize)
        const ov = ovRef.current
        const stop = (e: Event) => { e.preventDefault(); e.stopPropagation() }
        if (ov) {
            ov.addEventListener("wheel", stop, { passive: false })
            ov.addEventListener("touchmove", stop, { passive: false })
        }
        // swipe left / right on touch screens to move between photos (same as the arrows)
        let sx = 0, sy = 0, st = 0, tracking = false
        const onStart = (e: TouchEvent) => {
            if (e.touches.length !== 1) { tracking = false; return }
            tracking = true; sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now()
        }
        const onEnd = (e: TouchEvent) => {
            if (!tracking) return
            tracking = false
            const t = e.changedTouches[0]; if (!t) return
            const dx = t.clientX - sx, dy = t.clientY - sy
            if (n > 1 && zoomRef.current === 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3 && Date.now() - st < 900) {
                swipedAt.current = Date.now()
                step(dx < 0 ? 1 : -1)
            }
        }
        if (ov) {
            ov.addEventListener("touchstart", onStart, { passive: true })
            ov.addEventListener("touchend", onEnd, { passive: true })
        }
        const t = setTimeout(() => backRef.current && backRef.current.focus({ preventScroll: true } as any), 60)
        return () => {
            clearTimeout(t)
            html.style.overflow = prev
            window.removeEventListener("keydown", onKey)
            window.removeEventListener("resize", onResize)
            if (ov) {
                ov.removeEventListener("wheel", stop)
                ov.removeEventListener("touchmove", stop)
                ov.removeEventListener("touchstart", onStart)
                ov.removeEventListener("touchend", onEnd)
            }
        }
    }, [open])

    useEffect(() => {
        if (!closing) return
        const onScroll = () => scrollShift.set(scrollAtClose.current - window.scrollY)
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [closing])

    const pick = (i: number) => {
        // touch screens: the first tap previews (fan out / widen), the second opens
        if (hoverNone.current && layout !== "strip" && touchPick !== i) {
            setTouchPick(i)
            return
        }
        openAt(i)
    }

    const label = (p: { i: number; light?: boolean; compact?: boolean }) => (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, fontFamily: MONO, fontSize: p.compact ? 8.5 : 9.5, letterSpacing: "0.07em", textTransform: "uppercase", color: p.light ? "rgba(255,255,255,0.92)" : MUTED, lineHeight: 1, whiteSpace: "nowrap" }}>
            <span style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", textBox: "trim-both cap alphabetic" } as React.CSSProperties}>{photos[p.i].caption}</span>
            {numbers && <span style={{ display: "block", fontVariantNumeric: "tabular-nums", textBox: "trim-both cap alphabetic" } as React.CSSProperties}>{pad2(p.i + 1)}</span>}
        </div>
    )
    // media and label are called as plain functions, not rendered as components: a component defined in here is a new one on every
    // render, so React would rebuild all the photos (and they would blink) each time the viewer changes photo
    const media = (p: { i: number; size: number; style?: React.CSSProperties }) => (
        <div ref={(el) => { imgRefs.current[p.i] = el }} style={{ position: "relative", overflow: "hidden", background: "rgb(236, 234, 230)", opacity: hidden === p.i ? 0 : 1, ...p.style }}>
            <img src={sizedSrc(photos[p.i].src, p.size)} alt={photos[p.i].caption} loading="lazy" decoding="async" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block", pointerEvents: "none" }} />
        </div>
    )

    // ---------------------------------------------------------------- A · contact prints
    let body: React.ReactNode = null
    if (layout === "strip") {
        const cols = stack ? 1 : Math.min(n, w < 460 ? 2 : n)
        const gap = Math.round(Math.max(10, 12 * u))
        const cw = (w - gap * (cols - 1)) / cols
        const mat = Math.max(4, Math.round(5 * u))
        const Card: any = expand ? motion.button : motion.div
        body = (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(" + cols + ", minmax(0, 1fr))", gap, padding: "16px 0 " + bottom + "px" }}>
                {photos.map((p, i) => {
                    const fx = hoverStyle !== "none"
                    const on = fx && hover === i
                    const dim = fx && hover !== null && !on
                    const tilt = hoverStyle === "tilt"
                    const rot = on && tilt ? (i % 2 ? 1.6 : -1.6) : 0
                    rots.current[i] = rot
                    return (
                        <Card
                            key={i}
                            {...(expand ? { type: "button", "aria-label": "Open photo: " + p.caption, onClick: () => pick(i) } : {})}
                            onPointerEnter={(e) => { if (e.pointerType === "mouse") setHover(i) }}
                            onPointerLeave={(e) => { if (e.pointerType === "mouse") setHover((h) => (h === i ? null : h)) }}
                            animate={{ y: on && tilt ? -10 : 0, scale: on ? 1.045 : dim ? 0.975 : 1, rotate: rot, opacity: dim ? 0.55 : 1 }}
                            transition={SPRING}
                            style={{ ...resetBtn, position: "relative", zIndex: on ? 2 : 1, background: MAT, paddingTop: mat, paddingRight: mat, paddingLeft: mat, paddingBottom: 0, borderRadius: mat * 2, boxShadow: on ? SHADOW_UP : SHADOW, cursor: expand ? "zoom-in" : "default" }}
                        >
                            {media({ i, size: 1024, style: { aspectRatio: "4 / 5", borderRadius: imgRadius } })}
                            <div style={{ padding: "8px 2px 8px" }}>{label({ i, compact: cw < 130 })}</div>
                        </Card>
                    )
                })}
            </div>
        )
    }

    // ---------------------------------------------------------------- B · the pile
    if (layout === "pile") {
        const cw = Math.round(Math.max(112, Math.min(190, w * 0.3)))
        const mat = Math.max(5, Math.round(6 * u))
        const imgW = cw - mat * 2
        const imgH = imgW / 0.8
        const cardH = mat + imgH + 30
        const spread = rootHover || touchPick !== null
        const spacing = Math.min(cw * 1.06, (w - cw - 8) / Math.max(1, n - 1))
        const H = Math.round(cardH + Math.max(40, 56 * u))
        const mid = (n - 1) / 2
        body = (
            <div style={{ margin: "8px 0" }}>
            <div
                onPointerEnter={(e) => { if (e.pointerType === "mouse") setRootHover(true) }}
                onPointerLeave={(e) => { if (e.pointerType === "mouse") { setRootHover(false); setHover(null) } }}
                style={{ position: "relative", height: H }}
            >
                {photos.map((p, i) => {
                    const k = i - mid
                    const restRot = (i % 2 ? 1 : -1) * (3 + ((i * 5) % 6))
                    const on = spread && hover === i
                    const x = spread ? k * spacing : k * 9 * u
                    const y = spread ? (on ? -16 : Math.abs(k) * 7) : (i % 2 ? 4 : -4)
                    const rot = spread ? (on ? 0 : k * 3.5) : restRot
                    rots.current[i] = rot
                    return (
                        <motion.button
                            key={i}
                            type="button"
                            aria-label={"Open photo: " + p.caption}
                            onClick={() => pick(i)}
                            onPointerEnter={(e) => { if (e.pointerType === "mouse") setHover(i) }}
                            onPointerLeave={(e) => { if (e.pointerType === "mouse") setHover((h) => (h === i ? null : h)) }}
                            initial={false}
                            animate={{ x, y, rotate: rot, scale: on ? 1.06 : 1 }}
                            transition={{ ...SPRING, delay: spread && !on ? Math.abs(k) * 0.02 : 0 }}
                            style={{ ...resetBtn, position: "absolute", left: "50%", top: "50%", width: cw, marginLeft: -cw / 2, marginTop: -cardH / 2, zIndex: on ? 20 : i + 1, background: MAT, paddingTop: mat, paddingRight: mat, paddingLeft: mat, paddingBottom: 0, borderRadius: 3, boxShadow: on ? SHADOW_UP : SHADOW, cursor: "zoom-in" }}
                        >
                            {media({ i, size: 1024, style: { width: imgW, height: imgH, borderRadius: 2 } })}
                            <div style={{ height: 30, display: "flex", alignItems: "center", padding: "0 2px" }}><div style={{ width: "100%" }}>{label({ i, compact: cw < 150 })}</div></div>
                        </motion.button>
                    )
                })}
            </div>
                <div style={{ marginTop: 6, textAlign: "center", fontFamily: MONO, fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: MUTED, opacity: spread ? 0 : 1, transition: "opacity .3s ease", pointerEvents: "none" }}>
                    {hoverNone.current ? "( Tap to fan out )" : "( Hover to fan out )"}
                </div>
            </div>
        )
    }

    // ---------------------------------------------------------------- C · light strips
    if (layout === "accordion") {
        const H = Math.round(Math.max(240, Math.min(340, w * 0.54)))
        const gap = Math.max(6, Math.round(8 * u))
        const active = hover !== null ? hover : touchPick
        body = (
            <div style={{ display: "flex", gap, height: H, padding: "8px 0" }} onPointerLeave={(e) => { if (e.pointerType === "mouse") setHover(null) }}>
                {photos.map((p, i) => {
                    const on = active === i
                    rots.current[i] = 0
                    return (
                        <button
                            key={i}
                            type="button"
                            aria-label={"Open photo: " + p.caption}
                            onClick={() => pick(i)}
                            onPointerEnter={(e) => { if (e.pointerType === "mouse") setHover(i) }}
                            onFocus={() => setHover(i)}
                            style={{ ...resetBtn, position: "relative", flexGrow: on ? 3.2 : 1, flexBasis: 0, minWidth: 0, padding: 0, background: "transparent", cursor: "zoom-in", transition: "flex-grow .65s cubic-bezier(.22,1,.36,1)" }}
                        >
                            {media({ i, size: 1024, style: { position: "absolute", inset: 0, borderRadius: imgRadius } })}
                            <div style={{ position: "absolute", inset: 0, borderRadius: imgRadius, pointerEvents: "none", background: "linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0) 45%)", opacity: on ? 1 : 0.35, transition: "opacity .5s ease" }} />
                            <div style={{ position: "absolute", left: 12, top: 12, fontFamily: MONO, fontSize: 9.5, letterSpacing: "0.07em", color: "rgba(255,255,255,0.92)", pointerEvents: "none" }}>{pad2(i + 1)}</div>
                            <div style={{ position: "absolute", left: 12, right: 12, bottom: 12, pointerEvents: "none", opacity: on ? 1 : 0, transform: on ? "none" : "translateY(6px)", transition: "opacity .4s ease, transform .5s cubic-bezier(.22,1,.36,1)" }}>
                                {label({ i, light: true })}
                            </div>
                        </button>
                    )
                })}
            </div>
        )
    }

    // ---------------------------------------------------------------- expanded viewer
    const roundBtn = (off: boolean): React.CSSProperties => ({ ...resetBtn, pointerEvents: off ? "none" : "auto", width: 38, height: 38, borderRadius: 999, background: MAT, border: "1px solid " + LINE, boxShadow: SHADOW, color: INK, cursor: "pointer", opacity: off ? 0.4 : 1, display: "flex", alignItems: "center", justifyContent: "center", transition: "opacity .2s ease" })
    const zoomBar = (
        <>
            <button type="button" aria-label="Zoom out" disabled={zoom <= 1} {...onTap(() => zoomBy(-1))} style={roundBtn(zoom <= 1)}>
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7h8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </button>
            <div aria-live="polite" style={{ minWidth: 56, textAlign: "center", fontFamily: MONO, fontSize: 12, letterSpacing: "0.08em", color: INK, fontVariantNumeric: "tabular-nums" }}>{Math.round(zoom * 100)}%</div>
            <button type="button" aria-label="Zoom in" disabled={zoom >= ZOOMS[ZOOMS.length - 1]} {...onTap(() => zoomBy(1))} style={roundBtn(zoom >= ZOOMS[ZOOMS.length - 1])}>
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 3v8M3 7h8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </button>
        </>
    )
    const viewer =
        typeof document !== "undefined" && !isCanvas
            ? createPortal(
                  <AnimatePresence onExitComplete={() => { setClosing(false); scrollShift.set(0); setHidden(null); setTouchPick(null); lastFocus.current && lastFocus.current.focus && lastFocus.current.focus({ preventScroll: true } as any) }}>
                      {open !== null && (
                          <motion.div key="viewer" ref={ovRef} data-lenis-prevent="" role="dialog" aria-modal="true" aria-label={photos[open].caption} style={{ position: "fixed", inset: 0, zIndex: 9999 }}>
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
                                  variants={{ exit: () => ({ ...toStyle(fromRef.current || target(open)), boxShadow: SHADOW_FLY_START, transition: FLY_CLOSE }) }}
                                  initial={{ ...toStyle(fromRef.current || target(open)), boxShadow: SHADOW_FLY_START }}
                                  animate={{ ...toStyle(target(open)), boxShadow: SHADOW_FLY_END }}
                                  exit="exit"
                                  transition={FLY_OPEN}
                                  onClick={close}
                                  style={{ position: "fixed", overflow: "hidden", background: "transparent", cursor: "zoom-out", pointerEvents: "auto", willChange: "left, top, width, height", isolation: "isolate", WebkitMaskImage: "-webkit-radial-gradient(white, black)" }}
                              >
                                  <motion.div
                                      drag={zoom > 1}
                                      dragConstraints={{ left: -panLimit(zoom).x, right: panLimit(zoom).x, top: -panLimit(zoom).y, bottom: panLimit(zoom).y }}
                                      dragElastic={0}
                                      dragMomentum={false}
                                      animate={{ scale: zoom }}
                                      transition={PAN_T}
                                      onClick={(e) => { if (zoomRef.current > 1) e.stopPropagation() }}
                                      style={{ position: "absolute", inset: -2, x: panX, y: panY, willChange: "transform", backfaceVisibility: "hidden", touchAction: zoom > 1 ? "none" : "auto", cursor: zoom > 1 ? "grab" : "inherit" }}
                                  >
                                  <img src={sizedSrc(photos[open].src, 1024)} alt="" aria-hidden="true" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                                  <AnimatePresence initial={false}>
                                      <motion.img
                                          key={open}
                                          src={sizedSrc(photos[open].src, 2048)}
                                          alt={photos[open].caption}
                                          decoding="async"
                                          draggable={false}
                                          onLoad={() => setHiLoaded((m) => (m[open] ? m : { ...m, [open]: true }))}
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: hiLoaded[open] ? 1 : 0 }}
                                          exit={{ opacity: 0 }}
                                          transition={{ duration: 0.4, ease: EASE }}
                                          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                                      />
                                  </AnimatePresence>
                                  </motion.div>
                              </motion.div>
                              </motion.div>
                              <motion.div
                                  initial={{ opacity: 0, y: -6 }}
                                  animate={{ opacity: 1, y: 0, transition: { delay: 0.32, duration: 0.4, ease: EASE } }}
                                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                                  style={{ position: "fixed", top: 20, left: 20 }}
                              >
                                  <button ref={backRef} type="button" {...onTap(close)} style={{ ...resetBtn, display: "flex", alignItems: "center", gap: 8, padding: "9px 14px", borderRadius: 999, background: MAT, border: "1px solid " + LINE, boxShadow: SHADOW, fontFamily: SANS, fontSize: 14, color: INK, cursor: "pointer" }}>
                                      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M8.5 3 4.5 7l4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                      Back
                                  </button>
                              </motion.div>
                              <motion.div
                                  initial={{ opacity: 0, y: 6 }}
                                  animate={{ opacity: 1, y: 0, transition: { delay: 0.38, duration: 0.4, ease: EASE } }}
                                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                                  style={{ position: "fixed", left: 0, right: 0, bottom: controlsBottom(22), display: "flex", justifyContent: "center", alignItems: "center", gap: 14, pointerEvents: "none" }}
                              >
                                  {zoomMode ? zoomBar : (<>
                                  {n > 1 && (
                                      <button type="button" aria-label="Previous photo" {...onTap(() => step(-1))} style={{ ...resetBtn, pointerEvents: "auto", width: 38, height: 38, borderRadius: 999, background: MAT, border: "1px solid " + LINE, boxShadow: SHADOW, color: INK, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M8.5 3 4.5 7l4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                      </button>
                                  )}
                                  <div style={{ minWidth: 190, textAlign: "center", fontFamily: MONO, fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: INK }}>
                                      <span style={{ color: MUTED, fontVariantNumeric: "tabular-nums" }}>{pad2(open + 1)}</span>
                                      {"   " + photos[open].caption}
                                  </div>
                                  {n > 1 && (
                                      <button type="button" aria-label="Next photo" {...onTap(() => step(1))} style={{ ...resetBtn, pointerEvents: "auto", width: 38, height: 38, borderRadius: 999, background: MAT, border: "1px solid " + LINE, boxShadow: SHADOW, color: INK, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M5.5 3 9.5 7l-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                      </button>
                                  )}
                                  </>)}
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

addPropertyControls(PersonalPhotos, {
    layout: { type: ControlType.Enum, title: "Layout", options: ["strip", "pile", "accordion"], optionTitles: ["Prints", "Pile", "Strips"], defaultValue: "strip" },
    zoomViewer: { type: ControlType.Boolean, title: "Viewer zoom", description: "Zoom in / out in the full-screen view instead of caption + arrows (always on for a single photo).", defaultValue: false, enabledTitle: "On", disabledTitle: "Off" },
    expand: { type: ControlType.Boolean, title: "Expand", description: "Click to open the photo full screen.", defaultValue: true, enabledTitle: "On", disabledTitle: "Off", hidden: (p: any) => p.layout !== "strip" },
    hoverStyle: { type: ControlType.Enum, title: "Hover", options: ["tilt", "zoom", "none"], optionTitles: ["Lift + tilt", "Zoom", "Off"], defaultValue: "tilt", displaySegmentedControl: true, hidden: (p: any) => p.layout !== "strip" },
    stack: { type: ControlType.Boolean, title: "Stack", description: "One photo per row (e.g. on Phone).", defaultValue: false, enabledTitle: "Yes", disabledTitle: "No", hidden: (p: any) => p.layout !== "strip" },
    numbers: { type: ControlType.Boolean, title: "Numbers", defaultValue: true, enabledTitle: "Show", disabledTitle: "Hide" },
    bottom: { type: ControlType.Number, title: "Bottom space", defaultValue: 36, min: 0, max: 64, step: 4, unit: "px", displayStepper: true, hidden: (p: any) => p.layout !== "strip" },
    items: {
        type: ControlType.Array,
        title: "Photos",
        description: "Leave empty to use the default set.",
        control: {
            type: ControlType.Object,
            controls: {
                image: { type: ControlType.ResponsiveImage, title: "Image" },
                caption: { type: ControlType.String, title: "Caption", defaultValue: "Caption" },
            },
        },
        defaultValue: [],
    },
})
