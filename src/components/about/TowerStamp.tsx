/* eslint-disable */
// @ts-nocheck
"use client"
import * as React from "react"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-shim"

/**
 * TowerStamp — a small engraved stamp of the Montesarchio tower.
 * Easter egg: click (or Enter) peels the stamp off and an illustrated
 * Domenico appears, taking photos. Click him to shoot again.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
interface Props {
    hoverLabel?: string
    stampWidth?: number
    tilt?: number
    easterEgg?: boolean
    style?: React.CSSProperties
}

const RED = "#C2412D"
const PAPER = "#FBF4E6"
const SHEET = "#FBF7EE"
const INK = "rgba(110,110,118,.6)"
const EASE = "cubic-bezier(.32,.72,0,1)"

function Tower() {
    return (
        <svg viewBox="0 0 100 124" width="100%" height="100%" style={{ display: "block" }} aria-hidden="true">
            <rect width="100" height="124" fill={PAPER} />
            <g stroke={RED} fill="none" strokeLinecap="round" strokeLinejoin="round">
                <g className="ts-bird" strokeWidth="0.9">
                    <path d="M58 22q3-3 6 0q3-3 6 0" />
                    <path d="M70 15q2-2 4 0q2-2 4 0" />
                    <path d="M20 30q2.4-2.4 4.8 0q2.4-2.4 4.8 0" strokeWidth="0.8" />
                </g>
                <path d="M2 112 14 100c6-6 12-12 18-14l8-4h22l8 3c6 3 12 8 17 14l11 13" strokeWidth="1.5" fill={PAPER} />
                <path d="M14 104l6-5M22 100l6-4M30 96l4-3M70 92l5 4M76 98l5 4M84 104l4 4" strokeWidth="0.8" />
                <path d="M36 92l3 3-2 4M60 90l-2 4 3 3M48 96l2 4" strokeWidth="0.8" />
                <path d="M64 86V76h22v13" strokeWidth="1.3" fill={PAPER} />
                <path d="M64 76h22M70 80h2M78 80h2M70 84h2" strokeWidth="0.9" />
                <path d="M37 86l3-14h20l3 14z" strokeWidth="1.4" fill={PAPER} />
                <path d="M40 72h20" strokeWidth="1.8" />
                <path d="M41 72V38h18v34" strokeWidth="1.4" fill={PAPER} />
                <g strokeWidth="0.7"><path d="M54 40v30M56.5 40v30" /><path d="M58.4 40v30" strokeWidth="1" /></g>
                <g strokeWidth="0.7"><path d="M57 75l1.5 9M59 75l1.6 9M61 76l1.4 8" /></g>
                <path d="M48 48v6M47 62v5" strokeWidth="1.6" />
                <path d="M39 38h22" strokeWidth="1.4" />
                <path d="M42 38v-3M45.5 38v-3M49 38v-3M52.5 38v-3M56 38v-3M59 38v-3" strokeWidth="0.9" />
                <path d="M38 35h24v-7h-3v3h-3.5v-3h-3.5v3h-3.5v-3h-3.5v3H41v-3h-3z" strokeWidth="1.3" fill={PAPER} />
                <g strokeWidth="0.9" fill={PAPER}><path d="M18 99a4 4 0 0 1 7-3 3 3 0 0 1 4 4" /><path d="M76 93a4 4 0 0 1 7-2 3 3 0 0 1 4 4" /></g>
                <g strokeWidth="0.7" opacity="0.6"><path d="M8 116h20M36 118h28M72 116h20" /></g>
            </g>
        </svg>
    )
}

function Postmark({ w, h }: { w: number; h: number }) {
    const s = w / 84
    return (
        <svg className="ts-postmark" width={52 * s} height={36 * s} viewBox="0 0 64 44" style={{ left: w * 0.66, top: h * 0.7, transform: "rotate(-9deg)" }} aria-hidden="true">
            <g fill="none" stroke={INK} strokeLinecap="round">
                <circle cx="18" cy="22" r="15" strokeWidth="1.3" strokeDasharray="30 2.5 18 3" />
                <circle cx="18" cy="22" r="10.5" strokeWidth=".7" />
                <path d="M11 22h14" strokeWidth=".9" />
                <g strokeWidth=".9"><circle cx="14" cy="17" r=".6" /><circle cx="18" cy="16" r=".6" /><circle cx="22" cy="17" r=".6" /><circle cx="14" cy="27" r=".6" /><circle cx="18" cy="28" r=".6" /><circle cx="22" cy="27" r=".6" /></g>
                <g strokeWidth="1.2">
                    <path d="M35 12c4-3 8 3 12 0s8 3 12 0" />
                    <path d="M35 19c4-3 8 3 12 0s8 3 12 0" />
                    <path d="M35 26c4-3 8 3 12 0s8 3 12 0" />
                    <path d="M35 33c4-3 8 3 12 0s8 3 12 0" />
                </g>
            </g>
        </svg>
    )
}

function Me({ shootKey }: { shootKey: number }) {
    const s = shootKey > 0 ? " ts-shoot" : ""
    return (
        <svg key={shootKey} className={"ts-me" + s} viewBox="0 0 200 230" width="100%" height="100%" style={{ display: "block", overflow: "visible" }} aria-hidden="true">
            <path d="M24 230c2-46 34-72 76-72s74 26 76 72z" fill="#C9DAEA" />
            <path d="M84 158l16 20 16-20" fill="none" stroke="#AFC5DA" strokeWidth="4" strokeLinejoin="round" />
            <path d="M100 178v52" stroke="#AFC5DA" strokeWidth="2" />
            <path d="M86 128h28v32c-8 6-20 6-28 0z" fill="#D99E7B" />
            <circle cx="60" cy="100" r="9" fill="#D99E7B" /><circle cx="140" cy="100" r="9" fill="#D99E7B" />
            <ellipse cx="100" cy="96" rx="40" ry="46" fill="#EDBA95" />
            <path d="M60 98c0 36 18 48 40 48s40-12 40-48c-5 18-14 26-24 27-6 1-10-3-16-3s-10 4-16 3c-10-1-19-9-24-27z" fill="#3A2A22" />
            <path d="M88 128c6 5 18 5 24 0" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" />
            <g fill="#2A1C15">
                <circle cx="64" cy="82" r="11" /><circle cx="68" cy="64" r="13" /><circle cx="82" cy="50" r="14" /><circle cx="100" cy="45" r="15" />
                <circle cx="118" cy="50" r="14" /><circle cx="132" cy="64" r="13" /><circle cx="136" cy="82" r="11" />
                <circle cx="90" cy="60" r="10" /><circle cx="110" cy="60" r="10" /><circle cx="76" cy="72" r="8" /><circle cx="124" cy="72" r="8" />
            </g>
            <path d="M74 80q9-5 18 0" stroke="#2A1C15" strokeWidth="4" strokeLinecap="round" fill="none" />
            <g className="ts-lid"><ellipse cx="84" cy="92" rx="4.5" ry="5.5" fill="#1d1d1d" /><circle cx="85.5" cy="90" r="1.4" fill="#fff" /></g>
            <path d="M100 96q-3 10 2 13" stroke="#D99E7B" strokeWidth="3" strokeLinecap="round" fill="none" />
            <g className="ts-cam">
                <rect x="96" y="76" width="76" height="46" rx="9" fill="#232323" />
                <rect x="104" y="70" width="18" height="9" rx="2" fill="#232323" />
                <rect x="150" y="81" width="14" height="7" rx="2" fill="#6b6b6b" />
                <rect x="96" y="92" width="76" height="6" fill="#3a3a3a" />
                <circle cx="134" cy="99" r="17" fill="#3a3a3a" /><circle cx="134" cy="99" r="12" fill="#111" />
                <circle cx="134" cy="99" r="6" fill="#2b3f57" /><circle cx="131" cy="96" r="2.2" fill="#fff" opacity="0.8" />
                <ellipse cx="96" cy="108" rx="9" ry="12" fill="#EDBA95" />
                <ellipse cx="172" cy="104" rx="9" ry="13" fill="#EDBA95" />
            </g>
            <g className="ts-burst" fill="#FFE27A">
                <path d="M157 78l-6-14 9 10 2-15 3 15 9-10-6 14z" />
                <circle cx="157" cy="82" r="7" fill="#FFF6C8" />
            </g>
        </svg>
    )
}

const CSS = `
.ts-perf{position:absolute;inset:0;box-sizing:border-box;padding:3.5px;background:${SHEET};
  -webkit-mask:linear-gradient(#000 0 0) content-box,radial-gradient(circle,#0000 2.5px,#000 2.9px) -3.5px -3.5px/7px 7px round;
  mask:linear-gradient(#000 0 0) content-box,radial-gradient(circle,#0000 2.5px,#000 2.9px) -3.5px -3.5px/7px 7px round}
.ts-art{position:relative;box-sizing:border-box;width:100%;height:100%;overflow:hidden;border:5px solid ${SHEET};box-shadow:inset 0 0 0 .6px rgba(194,65,45,.25)}
.ts-frame{position:absolute;inset:2.5px;border:1px solid ${RED};pointer-events:none}
.ts-frame::after{content:"";position:absolute;inset:1.6px;border:.5px solid ${RED};opacity:.7}
.ts-grain{position:absolute;inset:0;pointer-events:none;opacity:.35;mix-blend-mode:multiply;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .55 0 0 0 0 .45 0 0 0 0 .35 0 0 0 .18 0'/%3E%3C/filter%3E%3Crect width='80' height='80' filter='url(%23n)'/%3E%3C/svg%3E")}
.ts-postmark{position:absolute;pointer-events:none;overflow:visible}
/* light: a soft paper edge and a short, faint lift, so it sits on the white without a heavy shadow */
.ts-stamp{filter:drop-shadow(0 0 .5px rgba(60,40,20,.3)) drop-shadow(0 1px 1px rgba(0,0,0,.06)) drop-shadow(0 4px 8px rgba(0,0,0,.06))}
/* dark follows the site's theme switch (data-theme), and the system setting only when no theme is chosen */
html[data-theme="dark"] .ts-stamp{filter:brightness(.92) drop-shadow(0 1px 1px rgba(0,0,0,.4)) drop-shadow(0 8px 14px rgba(0,0,0,.45))}
html[data-theme="dark"] .ts-postmark circle,html[data-theme="dark"] .ts-postmark path{stroke:rgba(150,150,158,.7)}
@media (prefers-color-scheme:dark){
  html:not([data-theme]) .ts-stamp{filter:brightness(.92) drop-shadow(0 1px 1px rgba(0,0,0,.4)) drop-shadow(0 8px 14px rgba(0,0,0,.45))}
  html:not([data-theme]) .ts-postmark circle,html:not([data-theme]) .ts-postmark path{stroke:rgba(150,150,158,.7)}
}
.ts-bird{animation:ts-fly 7s ease-in-out infinite;transform-box:fill-box}
@keyframes ts-fly{0%,100%{transform:translate(0,0)}50%{transform:translate(3px,-1.5px)}}
.ts-me .ts-cam{transform-origin:128px 100px}
.ts-me .ts-burst{opacity:0;transform-origin:157px 80px}
.ts-me .ts-lid{transform-origin:84px 92px}
.ts-shoot .ts-cam{animation:ts-kick .32s cubic-bezier(.3,.7,.4,1)}
.ts-shoot .ts-burst{animation:ts-burst .45s ease-out}
.ts-shoot .ts-lid{animation:ts-blink .32s}
@keyframes ts-kick{30%{transform:translate(1px,2px) rotate(2deg)}}
@keyframes ts-burst{0%{opacity:0;transform:scale(.3)}15%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.5)}}
@keyframes ts-blink{40%{transform:scaleY(.1)}}
@keyframes ts-flash{0%{opacity:0}12%{opacity:.75}100%{opacity:0}}
.ts-cursor{position:absolute;left:0;top:0;z-index:50;pointer-events:none;will-change:transform}
.ts-cursor-in{display:flex;align-items:flex-start;opacity:0;transform:scale(.85);transform-origin:0 0;transition:opacity .18s ease,transform .3s ${EASE}}
.ts-cursor.on .ts-cursor-in{opacity:1;transform:none}
.ts-pill{margin:18px 0 0 -2px;padding:9px 14px 10px;border-radius:14px;background:#212121;color:#F2F2F2;font:500 14px/1.35 "Inter Display",Inter,system-ui,sans-serif;letter-spacing:-.01em;box-sizing:border-box;width:max-content;max-width:228px;white-space:normal;text-wrap:balance;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),0 1px 2px rgba(0,0,0,.10),0 10px 24px -10px rgba(0,0,0,.45)}
.ts-cursor.flip .ts-cursor-in{flex-direction:row-reverse;transform-origin:100% 0}
.ts-cursor.flip .ts-pill{margin:18px -2px 0 0}
.ts-cursor.flip .ts-arrow{transform:scaleX(-1)}
@media (prefers-reduced-motion:reduce){.ts-bird,.ts-shoot *{animation:none!important}}
`

export default function TowerStamp(props: Props) {
    const { hoverLabel = "The tower on the hill of my small hometown", stampWidth = 84, tilt = 0, style } = props
    const easterEgg = false // click/tap reveal switched off; hover label only
    const w = Math.max(48, stampWidth)
    const h = Math.round(w * 1.24)
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const [open, setOpen] = useState(false)
    const [hover, setHover] = useState(false)
    const [shots, setShots] = useState(0)
    const timer = useRef<any>(null)
    const rootRef = useRef<HTMLDivElement>(null)
    const curRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLSpanElement>(null)
    // lay the label out deterministically: one line if short, two even lines if long, box hugging the text
    useLayoutEffect(() => {
        const t = textRef.current
        const pill = t && (t.parentElement as HTMLElement)
        if (!t || !pill || typeof document === "undefined") return
        let cancelled = false
        const fit = () => {
            if (cancelled) return
            pill.style.width = "max-content"
            pill.style.maxWidth = "none"
            pill.style.whiteSpace = "nowrap"
            const one = t.offsetWidth
            const scale = t.getBoundingClientRect().width / (one || 1) || 1
            pill.style.whiteSpace = "normal"
            pill.style.maxWidth = ""
            if (one <= 200) { pill.style.width = Math.ceil(one) + 28 + "px"; pill.style.whiteSpace = "nowrap"; return }
            pill.style.width = Math.ceil(one / 2 + 18) + 28 + "px"
            const range = document.createRange()
            range.selectNodeContents(t)
            let max = 0
            for (const r of Array.from(range.getClientRects())) max = Math.max(max, r.width / scale)
            if (max > 0) pill.style.width = Math.ceil(max) + 28 + "px"
        }
        fit()
        if ((document as any).fonts && (document as any).fonts.ready) (document as any).fonts.ready.then(fit)
        return () => { cancelled = true }
    }, [hoverLabel])
    const moveCursor = (e: React.PointerEvent) => {
        const root = rootRef.current, cur = curRef.current
        if (!root || !cur) return
        const r = root.getBoundingClientRect()
        const flip = e.clientX + cur.offsetWidth + 16 > window.innerWidth
        cur.classList.toggle("flip", flip)
        const x = e.clientX - r.left - (flip ? cur.offsetWidth : 0)
        cur.style.transform = `translate3d(${x}px, ${e.clientY - r.top}px, 0)`
    }
    useEffect(() => () => clearTimeout(timer.current), [])

    const peel = () => {
        if (!easterEgg || isCanvas || open) return
        setOpen(true)
        timer.current = setTimeout(() => setShots((n) => n + 1), 700)
    }
    const shoot = () => setShots((n) => n + 1)
    const reset = () => { clearTimeout(timer.current); setOpen(false); setShots(0) }

    const avH = Math.round(h * 1.42)
    const avW = Math.round(avH * (200 / 230))

    return (
        <div ref={rootRef} style={{ position: "relative", width: "100%", height: h + 16, ...style }}>
            <style>{CSS}</style>

            {/* revealed: Domenico with his camera */}
            {easterEgg && (
                <div style={{ position: "absolute", left: 0, bottom: 0, width: avW, height: avH, opacity: open ? 1 : 0, transform: open ? "none" : "translateY(10px) scale(.92)", transformOrigin: "30% 100%", transition: `opacity .45s .18s, transform .65s .18s ${EASE}`, pointerEvents: open ? "auto" : "none" }}>
                    <button type="button" onClick={shoot} aria-label="Take another photo" style={{ all: "unset", display: "block", width: "100%", height: "100%", cursor: "pointer" }}>
                        <Me shootKey={shots} />
                    </button>
                    <div key={"f" + shots} style={{ position: "absolute", inset: "-20% -30%", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,255,255,.95), rgba(255,255,255,0))", opacity: 0, pointerEvents: "none", animation: shots ? "ts-flash .5s ease-out" : "none" }} />
                    <button type="button" onClick={reset} style={{ all: "unset", position: "absolute", left: avW + 8, bottom: 6, whiteSpace: "nowrap", font: "500 10px/1 'JetBrains Mono', ui-monospace, monospace", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--token-0f0ae4b9-e928-41c5-b457-bbd33ae176d3, #4d4d4d)", opacity: 0.8, cursor: "pointer" }}>
                        {"Shot " + Math.min(Math.max(shots, 1), 36) + " of 36 · put it back ↺"}
                    </button>
                </div>
            )}

            {/* the stamp */}
            <div
                className="ts-stamp"
                role={easterEgg ? "button" : "img"}
                tabIndex={easterEgg ? 0 : undefined}
                aria-label={easterEgg ? "A stamp of the Montesarchio tower. Peel it" : "Stamp of the Montesarchio tower"}
                onClick={peel}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); peel() } }}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") { moveCursor(e); setHover(true) } }}
                onPointerMove={(e) => { if (e.pointerType === "mouse") moveCursor(e) }}
                onPointerLeave={() => setHover(false)}
                style={{
                    position: "absolute", left: 4, top: 4, width: w, height: h,
                    cursor: hoverLabel && !isCanvas ? "none" : "default",
                    transformOrigin: "10% 95%",
                    transform: open ? "translate(-60px,-50px) rotate(-38deg) scale(.6)" : hover ? `rotate(${tilt}deg) translateY(-3px) scale(1.03)` : `rotate(${tilt}deg)`,
                    opacity: open ? 0 : 1,
                    pointerEvents: open ? "none" : "auto",
                    transition: `transform .7s ${EASE}, opacity .45s ${open ? ".2s" : "0s"}`,
                    outline: "none",
                }}
            >
                <div className="ts-perf"><div className="ts-art"><Tower /><div className="ts-frame" /><div className="ts-grain" /></div></div>
                <Postmark w={w} h={h} />
            </div>

            {/* hover label, follows the mouse like a multiplayer cursor */}
            {hoverLabel && !isCanvas && (
                <div ref={curRef} className={"ts-cursor" + (hover && !open ? " on" : "")} aria-hidden="true">
                    <div className="ts-cursor-in">
                        <svg className="ts-arrow" width="22" height="22" viewBox="0 0 22 22" style={{ flexShrink: 0, overflow: "visible" }}>
                            <path d="M3 3 19 9.5 11.6 11.6 9.5 19z" fill="#fff" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
                            <path d="M3 3 19 9.5 11.6 11.6 9.5 19z" fill="#212121" stroke="#212121" strokeWidth="2.4" strokeLinejoin="round" />
                        </svg>
                        <div className="ts-pill"><span ref={textRef}>{hoverLabel}</span></div>
                    </div>
                </div>
            )}
        </div>
    )
}

addPropertyControls(TowerStamp, {
    hoverLabel: { type: ControlType.String, title: "Hover label", defaultValue: "The tower on the hill of my small hometown", displayTextArea: false },
    stampWidth: { type: ControlType.Number, title: "Stamp width", defaultValue: 84, min: 48, max: 200, step: 1, unit: "px" },
    tilt: { type: ControlType.Number, title: "Tilt", defaultValue: 0, min: -15, max: 15, step: 1, unit: "°" },
})
