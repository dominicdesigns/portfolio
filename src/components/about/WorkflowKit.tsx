/* eslint-disable */
// @ts-nocheck
"use client"
// My workflow, Kit: the isometric component tray. Its card face lifts off and unfolds into the "How I work" modal.
// Built from corners-mock/workflow-kit.html by framer/build_workflow_kit.py; edit the source page, then rebuild.
import { useEffect, useRef } from "react"
import "@fontsource/caveat/500.css"
import "@fontsource/jetbrains-mono/500.css"
import { addPropertyControls, ControlType } from "@/lib/framer-shim"

const CSS = ".wk{\n  --bg:#fcfcfc;--card:#ffffff;--ink:#1a1a1a;--sec:#4d4d4d;--mute:#4d4d4d;--line:#e6e6e6;--track:#f2f2f2;\n  --obj:#ffffff;--shdA:#e4e4e4;--soft:rgba(26,26,26,.22);--fig:#0d99ff;\n  --out:cubic-bezier(.22,1,.36,1);--site:cubic-bezier(.32,.72,0,1);color-scheme:light}.wk,.wk *{box-sizing:border-box}.wk body{transition:background .3s ease,color .3s ease}.wk .mono{font:400 12px/16px \"JetBrains Mono\",ui-monospace,Menlo,monospace;letter-spacing:.04em;text-transform:uppercase;color:var(--mute)}.wk .wrap{max-width:1024px;margin:0 auto;padding:136px 32px 160px}.wk h3.sec{display:flex;align-items:center;gap:8px;font:500 24px/32px Inter;letter-spacing:-.01em;margin:0 0 24px}.wk .grid{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}.wk .copy h4{font:500 24px/1.4 Inter;letter-spacing:-.015em;margin:0 0 16px;max-width:400px}.wk .copy p{font:400 20px/1.45 Inter;letter-spacing:-.015em;color:var(--sec);margin:0 0 24px;max-width:400px}.wk .pill{flex:none;white-space:nowrap;display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px;border-radius:20px;background:var(--track);border:1px solid var(--line);color:var(--ink);font:500 14px Inter;text-decoration:none;cursor:pointer}.wk .pill svg{width:12px;height:12px}.wk .stage{position:relative;margin:0 auto;width:100%;max-width:440px}.wk .objBtn{display:block;width:100%;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;outline:none;border-radius:24px}.wk .objBtn:focus-visible{box-shadow:0 0 0 2px var(--fig)}.wk .objBtn svg{display:block;width:100%;height:auto;overflow:visible}.wk .o{fill:var(--obj);stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke;transition:fill .3s}.wk .k{fill:none;stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}.wk .k1{fill:none;stroke:var(--ink);stroke-width:1.1;stroke-linecap:round;vector-effect:non-scaling-stroke}.wk .kp{stroke-width:.8}.wk .s{fill:none;stroke:var(--soft);stroke-width:1;stroke-linecap:round;vector-effect:non-scaling-stroke}.wk .dash{stroke-dasharray:4 4}.wk .ink{fill:var(--ink)}.wk .shdA{fill:var(--shdA)}.wk .tx{font:500 7px \"JetBrains Mono\",monospace;fill:var(--ink);letter-spacing:.04em}.wk .float{transition:transform .5s var(--out)}.wk .objBtn:hover .float,.wk .objBtn:focus-visible .float{transform:translateY(-6px)}.wk .flying .src{opacity:0;transition:opacity .06s linear}.wk .src{transition:opacity .25s ease .2s}.wk .paused *{animation-play-state:paused!important}.wk .a1g{animation:a1g 4.4s var(--site) infinite}@keyframes a1g{0%{transform:translateY(-10px);opacity:0}12%{transform:translateY(0);opacity:1}30%{transform:translateY(-6px)}46%{transform:translateY(0)}62%{transform:translateY(-6px);opacity:1}78%{transform:translateY(26px);opacity:1}86%,100%{transform:translateY(26px);opacity:0}}.wk .a1s{animation:a1s 4.4s var(--site) infinite}@keyframes a1s{0%,74%{transform:none}80%{transform:translateY(3px)}90%,100%{transform:none}}.wk .a1p{animation:a1p 4.4s ease infinite}@keyframes a1p{0%,74%{opacity:0;transform:scale(.6)}80%{opacity:1;transform:none}96%,100%{opacity:0}}.wk .a1p,.wk .a3r{transform-box:fill-box;transform-origin:center}.wk .a2p{animation:a2p 5s var(--site) infinite}@keyframes a2p{0%{transform:translate(0,0)}40%{transform:translate(78px,45px)}52%{transform:translate(78px,45px)}62%{transform:translate(60px,58px)}86%{transform:translate(0,0)}100%{transform:translate(0,0)}}.wk .a2d{animation:a2d 5s var(--site) infinite;transform-box:fill-box}@keyframes a2d{0%{opacity:0}6%{opacity:1}90%{opacity:1}100%{opacity:0}}.wk .a2w{animation:a2w 5s var(--site) infinite}@keyframes a2w{0%,30%{opacity:0}42%,90%{opacity:1}100%{opacity:0}}.wk .a3k{animation:a3k 3.6s var(--site) infinite}@keyframes a3k{0%,18%{transform:none}32%,64%{transform:translate(20.8px,12px)}78%,100%{transform:none}}.wk .a3c{animation:a3c 3.6s var(--site) infinite}@keyframes a3c{0%,40%{transform:none}52%{transform:translateY(-10px)}64%,100%{transform:none}}.wk .a3r{animation:a3r 3.6s ease infinite}@keyframes a3r{0%,44%{opacity:0;transform:scale(.7)}52%{opacity:1;transform:none}70%,100%{opacity:0;transform:scale(1.1)}}.wk .a3g{animation:a3g 3.6s var(--site) infinite}@keyframes a3g{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}.wk .a4d{animation:a4d 4.8s var(--site) infinite}@keyframes a4d{0%{transform:translate(0,0);opacity:0}6%{opacity:1}30%{transform:translate(78px,45px)}40%{transform:translate(78px,45px)}66%{transform:translate(156px,90px)}74%{transform:translate(156px,90px);opacity:1}82%,100%{transform:translate(156px,90px);opacity:0}}.wk .a4a,.wk .a4b,.wk .a4c{animation:4.8s var(--site) infinite}.wk .a4a{animation-name:a4a}.wk .a4b{animation-name:a4b}.wk .a4c{animation-name:a4c}@keyframes a4a{0%,100%{transform:none}4%{transform:translateY(-8px)}12%{transform:none}}@keyframes a4b{0%,30%{transform:none}35%{transform:translateY(-8px)}42%,100%{transform:none}}@keyframes a4c{0%,66%{transform:none}71%{transform:translateY(-8px)}80%,100%{transform:none}}.wk .note{position:absolute;left:0;top:-24px;pointer-events:none;color:var(--sec);display:flex;flex-direction:column;align-items:flex-start;transition:transform .5s var(--out)}.wk .note span{font:500 24px/1 Caveat,cursive;transform:rotate(-6deg);display:block}.wk .note svg{width:56px;height:44px;margin:4px 0 0 48px}.wk .note path{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}.wk .stage:hover .note{transform:translate(4px,-2px)}.wk .cap{margin-top:8px;text-align:center}.wk .dim{position:fixed;inset:0;background:rgba(10,10,12,.45);opacity:0;pointer-events:none;z-index:20}.wk .modal{position:fixed;left:50%;top:50%;width:min(600px,calc(100vw - 32px));max-height:calc(100dvh - 64px);z-index:21;visibility:hidden;transform-origin:0 0;will-change:transform;backface-visibility:hidden}.wk .mcard{position:relative;height:100%;max-height:inherit;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;background:var(--card);border:1px solid var(--line);border-radius:24px;padding:32px;box-shadow:0 24px 64px rgba(0,0,0,.16)}.wk .ghost{position:absolute;inset:-1px;border-radius:inherit;pointer-events:none;background:var(--obj);border:2px solid var(--ink);opacity:0;overflow:hidden}.wk .ghost svg{width:100%;height:100%;display:block}.wk .mhead{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:8px}.wk .mhead h2{font:500 24px/40px Inter;letter-spacing:-.015em;margin:0}.wk .x{flex:none;width:40px;height:40px;border-radius:20px;border:1px solid var(--line);background:var(--track);color:var(--ink);display:grid;place-items:center;cursor:pointer}.wk .x svg{width:14px;height:14px}.wk .blk{padding:24px 0;border-top:1px solid var(--line)}.wk .blk:first-of-type{border-top:0}.wk .blk h3{font:500 20px/28px Inter;letter-spacing:-.015em;margin:0 0 16px}.wk .chips{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}.wk .chips li{height:32px;display:inline-flex;align-items:center;padding:0 12px;border-radius:16px;border:1px solid var(--line);background:var(--track);font:400 14px Inter;color:var(--ink)}.wk .blk p{font:400 16px/1.5 Inter;letter-spacing:-.01em;color:var(--sec);margin:0}.wk .uses{display:grid;gap:16px}.wk .use{display:grid;grid-template-columns:24px 1fr;gap:8px 12px}.wk .use .ic{width:24px;height:24px;border-radius:8px;display:grid;place-items:center;background:var(--track);border:1px solid var(--line)}.wk .use .ic svg{width:14px;height:14px}.wk .use h4{font:500 16px/24px Inter;margin:0}.wk .use p{grid-column:2}.wk .mfoot{padding-top:24px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:16px}.wk .rv{opacity:0}.wk .open .rv{animation:rv .5s var(--out) both;animation-delay:calc(var(--i,0) * 45ms + 270ms)}@keyframes rv{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.wk .fill{fill:var(--obj)}.wk .scrF{fill:var(--obj);stroke:var(--ink);stroke-width:1.2;vector-effect:non-scaling-stroke}.wk .tw{font:600 5.4px Inter;fill:var(--obj)}.wk .tb{font:600 5.4px Inter;fill:#fff}.wk .t6{font:500 5.5px Inter;fill:var(--ink);opacity:.6}.wk .agL{animation:agL 8s var(--site) infinite}.wk .agC{animation:agC 8s var(--site) infinite}.wk .agD{animation:agD 8s var(--site) infinite}@keyframes agL{0%{transform:translate(150px,150px);opacity:0}6%{opacity:1;transform:translate(82px,40px)}20%{transform:translate(194px,80px)}26%{transform:translate(82px,90px)}38%{transform:translate(194px,130px)}46%,88%{transform:translate(236px,70px);opacity:1}96%,100%{transform:translate(236px,70px);opacity:0}}@keyframes agC{0%,22%{transform:translate(20px,150px);opacity:0}26%{opacity:1;transform:translate(90px,52px)}34%{transform:translate(150px,66px)}44%{transform:translate(90px,102px)}52%{transform:translate(150px,118px)}60%,88%{transform:translate(40px,120px);opacity:1}96%,100%{opacity:0;transform:translate(40px,120px)}}@keyframes agD{0%,56%{transform:translate(260px,150px);opacity:0}60%{opacity:1}70%,88%{transform:translate(188px,34px);opacity:1}96%,100%{transform:translate(188px,34px);opacity:0}}.wk .gHero{animation:gHero 8s var(--site) infinite;transform-origin:0 0}@keyframes gHero{0%,6%{transform:scale(0)}20%,90%{transform:scale(1);opacity:1}97%,100%{opacity:0}}.wk .gC1{animation:gC1 8s var(--site) infinite;transform-origin:0 0}.wk .gC2{animation:gC2 8s var(--site) infinite;transform-origin:0 0}@keyframes gC1{0%,24%{transform:scale(0)}31%,90%{transform:scale(1);opacity:1}97%,100%{opacity:0}}@keyframes gC2{0%,31%{transform:scale(0)}38%,90%{transform:scale(1);opacity:1}97%,100%{opacity:0}}.wk .gT1,.wk .gT2,.wk .gT3,.wk .gT4{transform-origin:0 50%;animation:8s steps(6) infinite}.wk .gT1{animation-name:gT1}.wk .gT2{animation-name:gT2}.wk .gT3{animation-name:gT3}.wk .gT4{animation-name:gT4}@keyframes gT1{0%,26%{transform:scaleX(0)}34%,90%{transform:scaleX(1);opacity:1}97%,100%{opacity:0}}@keyframes gT2{0%,32%{transform:scaleX(0)}38%,90%{transform:scaleX(1);opacity:1}97%,100%{opacity:0}}@keyframes gT3{0%,42%{transform:scaleX(0)}46%,90%{transform:scaleX(1);opacity:1}97%,100%{opacity:0}}@keyframes gT4{0%,50%{transform:scaleX(0)}54%,90%{transform:scaleX(1);opacity:1}97%,100%{opacity:0}}.wk .gRow1{animation:gRow1 8s var(--site) infinite}.wk .gRow2{animation:gRow2 8s var(--site) infinite}.wk .gRow3{animation:gRow3 8s var(--site) infinite}@keyframes gRow1{0%,18%{opacity:0;transform:translateX(-4px)}22%,90%{opacity:1;transform:none}97%,100%{opacity:0}}@keyframes gRow2{0%,29%{opacity:0;transform:translateX(-4px)}33%,90%{opacity:1;transform:none}97%,100%{opacity:0}}@keyframes gRow3{0%,36%{opacity:0;transform:translateX(-4px)}40%,90%{opacity:1;transform:none}97%,100%{opacity:0}}.wk .gOk{animation:gOk 8s var(--site) infinite;transform-origin:50% 50%}@keyframes gOk{0%,70%{opacity:0;transform:scale(.3)}75%,90%{opacity:1;transform:none}97%,100%{opacity:0}}.wk .fig2 *,.wk .fig3 *{transform-box:fill-box}.wk .tt{font:600 7px Inter;fill:var(--ink);letter-spacing:-.01em}.wk .a7c{animation:a7c 3.6s var(--site) infinite}@keyframes a7c{0%,40%{transform:none}52%{transform:translate(-9px,5px)}64%,100%{transform:none}}@container wk (max-width:599px){.wk .grid{grid-template-columns:1fr;gap:56px}.wk h3.sec{margin-bottom:32px}.wk .stage{max-width:380px}}@media (max-width:820px){.wk .mcard{padding:24px}}@media (prefers-reduced-motion:reduce){.wk #obj *{animation:none!important}.wk .open .rv{animation:none;opacity:1}}@media (max-width:600px){.wk .mfoot{flex-direction:column;align-items:flex-start;gap:16px}}.wk{color:var(--ink);font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}.wk[data-host]{container:wk/inline-size}.wk a.pill{color:var(--ink)}.wk h3.sec svg{flex:none}html[data-theme=dark] .wk{--bg:#0f0f0f;--card:#171717;--ink:#f2f2f2;--sec:#999;--mute:#999;--line:#262626;--track:#1f1f1f;\n  --obj:#141414;--shdA:#000;--soft:rgba(237,237,237,.22);color-scheme:dark}html[data-theme=dark] .wk .dim{background:rgba(0,0,0,.6)}html[data-theme=dark] .wk .mcard{box-shadow:0 24px 64px rgba(0,0,0,.5)}:root .wk.wk-dark{--bg:#0f0f0f;--card:#171717;--ink:#f2f2f2;--sec:#999;--mute:#999;--line:#262626;--track:#1f1f1f;\n  --obj:#141414;--shdA:#000;--soft:rgba(237,237,237,.22);color-scheme:dark}:root .wk.wk-dark .dim{background:rgba(0,0,0,.6)}:root .wk.wk-dark .mcard{box-shadow:0 24px 64px rgba(0,0,0,.5)}:root .wk.wk-light{\n  --bg:#fcfcfc;--card:#ffffff;--ink:#1a1a1a;--sec:#4d4d4d;--mute:#4d4d4d;--line:#e6e6e6;--track:#f2f2f2;\n  --obj:#ffffff;--shdA:#e4e4e4;--soft:rgba(26,26,26,.22);color-scheme:light}:root .wk.wk-light .dim{background:rgba(10,10,12,.45)}:root .wk.wk-light .mcard{box-shadow:0 24px 64px rgba(0,0,0,.16)}@media (prefers-color-scheme:dark){html:not([data-theme]) .wk{--bg:#0f0f0f;--card:#171717;--ink:#f2f2f2;--sec:#999;--mute:#999;--line:#262626;--track:#1f1f1f;\n  --obj:#141414;--shdA:#000;--soft:rgba(237,237,237,.22);color-scheme:dark}html:not([data-theme]) .wk .dim{background:rgba(0,0,0,.6)}html:not([data-theme]) .wk .mcard{box-shadow:0 24px 64px rgba(0,0,0,.5)}}"
const STAGE = "  <h3 class=\"sec\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linejoin=\"round\"><path d=\"M10 2.5 16.5 6v8L10 17.5 3.5 14V6z\"/><path d=\"M3.5 6 10 9.5 16.5 6M10 9.5v8\"/></svg><span data-t=\"title\">My workflow</span></h3>\n  <div class=\"grid\">\n    <div class=\"copy\">\n      <h4 data-t=\"heading\">Crafting end-to-end experiences for complex, data-heavy products.</h4>\n      <p data-t=\"body\">I like owning a product area end to end, working in a small team, with numbers I can move. I want to be close to users, engineers and to see what I design reach production quickly.</p>\n      <a class=\"pill\" data-link href=\"/experiments\"><span data-t=\"button\">View experiments</span> <svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m4.5 2.5 3.5 3.5-3.5 3.5\"/></svg></a>\n    </div>\n    <div class=\"stage\">\n      <div class=\"note\" aria-hidden=\"true\"><span>Click to explore</span><svg viewBox=\"0 0 56 44\"><path d=\"M4 4c12 4 26 12 34 28\"/><path d=\"M30.5 28.5 38.5 33 41 23.5\"/></svg></div>\n      <button class=\"objBtn\" id=\"objBtn\" type=\"button\" aria-haspopup=\"dialog\" aria-controls=\"modal\" aria-label=\"Open my workflow: design process, core strengths and how I use AI\"><svg id=\"obj\" aria-hidden=\"true\"></svg></button>\n      <div class=\"cap\" id=\"cap\" hidden></div>\n    </div>\n  </div>"
const MODAL = "<div class=\"dim\" id=\"dim\" data-lenis-prevent></div>\n<div class=\"modal\" id=\"modal\" data-lenis-prevent role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"mTitle\" aria-hidden=\"true\">\n  <div class=\"mcard\" id=\"mcard\">\n    <div class=\"ghost\" id=\"ghost\"></div>\n    <div class=\"mhead\"><h2 id=\"mTitle\" class=\"rv\" style=\"--i:1\">How I work</h2>\n      <button class=\"x\" id=\"mx\" type=\"button\" aria-label=\"Close\"><svg viewBox=\"0 0 14 14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"><path d=\"m3 3 8 8M11 3l-8 8\"/></svg></button></div>\n    <section class=\"blk rv\" style=\"--i:2\"><h3>Design process</h3><ul class=\"chips\" data-list=\"Research Documentation, User Flows, Wireframing, User Research, User Interviews, AI Prototyping\"></ul></section>\n    <section class=\"blk rv\" style=\"--i:3\"><h3>Core strengths</h3><ul class=\"chips\" data-list=\"Detail oriented, Cross functional collaboration, SaaS, Design system, complex systems, Fintech, Customer facing products, Data driven\"></ul></section>\n    <section class=\"blk rv\" style=\"--i:4\"><h3>How I use AI in my work</h3><p>I actively integrate AI into my workflow, from early research and problem analysis to generating variations, testing concepts and prototyping with tools like Claude Code, Figma and Paper Design.</p></section>\n    <section class=\"blk rv\" style=\"--i:5\"><h3>Where is AI being used</h3><div class=\"uses\">\n      <div class=\"use\"><span class=\"ic\"><svg viewBox=\"0 0 14 14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" stroke-linecap=\"round\"><circle cx=\"6\" cy=\"6\" r=\"3.5\"/><path d=\"m8.6 8.6 3 3\"/></svg></span><h4>Research &amp; Discovery</h4><p>I use AI both in research to support discovery and sharpen up the problem statement, making it more comprehensible for me and for stakeholders, as well as to get to something testable faster.</p></div>\n      <div class=\"use\"><span class=\"ic\"><svg viewBox=\"0 0 14 14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m5 4-3 3 3 3M9 4l3 3-3 3\"/></svg></span><h4>Prototyping &amp; Building</h4><p>AI-assisted prototyping, I use Claude Code to build working prototypes, exploring layout variations and to show engineers the interaction I intend and build faster, to put a working prototype in front of users earlier in the process.</p></div>\n    </div></section>\n    <div class=\"mfoot rv\" style=\"--i:6\"><span class=\"mono\">Figma \u2022 Paper Design \u2022 Claude Code</span><a class=\"pill\" data-link href=\"/experiments\"><span data-t=\"button\">View experiments</span> <svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m4.5 2.5 3.5 3.5-3.5 3.5\"/></svg></a></div>\n  </div>\n</div>"
const FONTS = "https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..600&family=JetBrains+Mono:wght@400;500&family=Caveat:wght@500&display=swap"

// only used where the site theme engine isn't running (the Framer canvas): read the painted background behind the kit
function isDark(el) {
    const lum = (c) => {
        const m = c && c.match(/rgba?\(([^)]+)\)/)
        if (!m) return null
        const [r, g, b, a = 1] = m[1].split(",").map(parseFloat)
        if (a < 0.5) return null
        return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
    }
    for (let n = el && el.parentElement; n; n = n.parentElement) {
        const l = lum(getComputedStyle(n).backgroundColor)
        if (l != null) return l < 0.5
    }
    return matchMedia("(prefers-color-scheme: dark)").matches
}

function mountKit(host, portal) {
const $=s=>host.querySelector(s)||portal.querySelector(s)
const E={out:'cubic-bezier(.22,1,.36,1)',inout:'cubic-bezier(.65,0,.35,1)'}
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const root=document.documentElement
portal.querySelectorAll('[data-list]').forEach(ul=>ul.innerHTML=ul.dataset.list.split(',').map(s=>s.trim()).map(s=>`<li>${s[0].toUpperCase()+s.slice(1)}</li>`).join(''))

/* ---------- iso kit: everything is drawn flat, then projected ---------- */
const P=(u,v,h=0)=>[.866*(u-v),.5*(u+v)-h]
const plane=(h,x=0,y=0)=>`matrix(.866 .5 -.866 .5 ${(.866*(x-y)).toFixed(2)} ${(.5*(x+y)-h).toFixed(2)})`
function rr(x,y,w,d,r,n=6){r=Math.min(r,w/2,d/2);const o=[],c=[[x+w-r,y+r,-90],[x+w-r,y+d-r,0],[x+r,y+d-r,90],[x+r,y+r,180]]
  c.forEach(([cx,cy,a0])=>{for(let i=0;i<=n;i++){const a=(a0+90*i/n)*Math.PI/180;o.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}});return o}
const pth=pts=>'M'+pts.map(p=>p[0].toFixed(2)+' '+p[1].toFixed(2)).join('L')+'Z'
// a rounded block: footprint (x,y,w,d,r) from height h0 up to h1
function block(x,y,w,d,r,h0,h1,cls='o'){const top=rr(x,y,w,d,r).map(p=>P(p[0],p[1],h1)),t=h1-h0
  const n=[1,0];let lo=top[0],hi=top[0];top.forEach(p=>{if(p[0]<lo[0])lo=p;if(p[0]>hi[0])hi=p})
  const bot=top.map(p=>[p[0],p[1]+t])
  return `<path class="${cls}" d="${pth(bot)}"/><path class="k" d="M${lo.join(' ')}v${t}M${hi.join(' ')}v${t}"/><path class="${cls}" d="${pth(top)}"/>`}
// the solid ink shadow, nudged left/down like the reference
const shp=(x,y,w,d,r,dx,dy)=>pth(rr(x,y,w,d,r).map(p=>{const q=P(p[0],p[1],0);return[q[0]+dx,q[1]+dy]}))
const shadow=(x,y,w,d,r,dx=-6,dy=5)=>`<path class="shdA" d="${shp(x,y,w,d,r,dx*1.6,dy*1.6)}"/>`
const spark=(cx,cy,s=1,cls='')=>`<g class="${cls}" transform="translate(${cx} ${cy}) scale(${s})"><path class="k" d="M0-12v-6M8.5-8.5l4-4M12 0h6M-8.5-8.5l-4-4M-12 0h-6"/></g>`
const star=(cx,cy,r=7)=>`<path class="ink" d="M${cx} ${cy-r}C${cx+1.2} ${cy-1.2} ${cx+1.2} ${cy-1.2} ${cx+r} ${cy}C${cx+1.2} ${cy+1.2} ${cx+1.2} ${cy+1.2} ${cx} ${cy+r}C${cx-1.2} ${cy+1.2} ${cx-1.2} ${cy+1.2} ${cx-r} ${cy}C${cx-1.2} ${cy-1.2} ${cx-1.2} ${cy-1.2} ${cx} ${cy-r}Z"/>`
const pillBit=(x,y,a=30)=>`<rect class="o" x="${x}" y="${y}" width="16" height="6" rx="3" transform="rotate(${a} ${x+8} ${y+3})"/>`

/* each option: svg markup, the flat face the modal unfolds from, caption */
const OPT={
 1:{cap:'Every layer is a step, the next one lands on top',build(){
   const S=110,steps=[0,14,28,42],T=8
   let s=shadow(0,0,S,S,14)
   s+=`<g class="a1s">`
   steps.forEach((h,i)=>{s+=block(0,0,S,S,14,h,h+T)})
   const top=steps[3]+T
   s+=`<g class="src" id="src" data-w="${S}" data-h="${S}" transform="${plane(top)}"><rect x="0" y="0" width="${S}" height="${S}" rx="14" fill="none"/>
        <rect class="k1" x="16" y="16" width="44" height="30" rx="3"/><path class="k1" d="M16 16l44 30M60 16l-44 30"/><path class="k1" d="M70 20h24M70 30h18M70 40h22M16 62h78M16 74h60M16 86h70"/></g></g>`
   // dashed ghost layer hovering, then dropping on
   s+=`<g class="a1g"><path class="k dash" d="${pth(rr(0,0,S,S,14).map(p=>P(p[0],p[1],top+40)))}"/>
        <path class="k dash" d="${pth(rr(36,36,38,38,6).map(p=>P(p[0],p[1],top+40)))}"/></g>`
   s+=`<g class="a1p">${spark(...P(S,0,top+30),.8)}</g>`
   s+=pillBit(...P(S+26,S-10,0),20)+pillBit(...P(-24,S+14,0),-30)
   return s}},
 2:{cap:'A blueprint, drafted line by line',build(){
   const W=200,D=140
   let s=shadow(0,0,W,D,6)+block(0,0,W,D,6,0,4)
   let g='';for(let x=10;x<W;x+=10)g+=`<path class="s" d="M${x} 0V${D}"/>`;for(let y=10;y<D;y+=10)g+=`<path class="s" d="M0 ${y}H${W}"/>`
   s+=`<g class="src" id="src" data-w="${W}" data-h="${D}" transform="${plane(4)}"><rect x="0" y="0" width="${W}" height="${D}" rx="6" fill="none"/>${g}
     <path class="k1" d="M30 14H130M30 11v6M130 11v6"/><text class="tx" x="68" y="10">1440</text>
     <path class="k1" d="M24 24V104M21 24h6M21 104h6"/><text class="tx" transform="translate(19 74) rotate(-90)">900</text>
     <rect class="k dash a2d" x="30" y="24" width="100" height="80" rx="3"/>
     <g class="a2w"><path class="k1" d="M38 34h30M112 34h10"/><rect class="k1" x="38" y="44" width="40" height="28" rx="2"/><path class="k1" d="M38 44l40 28M78 44l-40 28"/><path class="k1" d="M86 48h34M86 56h26M86 64h30M38 82h84M38 90h60"/></g>
     <circle class="k1" cx="160" cy="80" r="22"/><path class="k1 dash" d="M160 58v44M138 80h44"/></g>`
   // ruler + pencil on the sheet
   s+=block(140,14,52,12,2,4,7)+`<g transform="${plane(7,140,14)}">${[...Array(10)].map((_,i)=>`<path class="k1" d="M${4+i*5} 0v${i%2?3:5}"/>`).join('')}</g>`
   const pen=`${block(0,0,54,7,3.5,12,19)}<path class="ink" d="${pth([P(-10,3.5,15.5),P(0,0,19),P(0,7,12)])}"/>`
   s+=`<g class="a2p"><g transform="translate(${P(36,22,0).join(' ')})">${pen}</g></g>`
   s+=`<g>${spark(...P(W+10,-8,18),.7)}</g>`
   return s}},
 3:{cap:'',build(){
   const W=180,D=130
   let s=shadow(0,0,W,D,16)+block(0,0,W,D,16,0,10)
   s+=`<g transform="${plane(10)}"><rect class="s" x="8" y="8" width="${W-16}" height="${D-16}" rx="10"/></g>`
   // button
   s+=block(18,18,72,24,12,10,20)+`<g transform="${plane(20)}"><path class="k1" d="M38 30h32"/></g>`
   // toggle
   s+=block(108,18,52,24,12,10,20)+`<g class="a3k"><g>${block(112,21,18,18,9,20,27,'o')}</g></g>`
   // small checklist card (fills the free corner, kept low and airy)
   s+=block(128,66,36,32,6,10,20)+`<g transform="${plane(20)}"><rect class="k1" x="134" y="73" width="5" height="5" rx="1.5"/><path class="k1" d="M135.2 75.6l1.2 1.2 2-2.4"/><path class="k1" d="M143 75.5h14"/><rect class="k1" x="134" y="85" width="5" height="5" rx="1.5"/><path class="k1" d="M143 87.5h10"/></g>`
   // card (the one that pops)
   s+=`<g class="a3c">${block(18,58,100,44,8,10,20)}<g class="src" id="src" data-w="100" data-h="44" data-crop="1" transform="${plane(20,18,58)}"><rect x="0" y="0" width="100" height="44" rx="8" fill="none"/>
       <path class="k1" d="M5.5 8.8h23.0" style="stroke-width:2.4;stroke-linecap:round"/><path class="k1" d="M5.5 19.8h23.3" style="stroke-width:1.6;stroke-linecap:round"/>
       <rect class="k1 kp" x="5.5" y="25.5" width="31.2" height="3.9" rx="1.95"/><rect class="k1 kp" x="38.8" y="25.5" width="16.0" height="3.9" rx="1.95"/><rect class="k1 kp" x="56.8" y="25.5" width="17.0" height="3.9" rx="1.95"/><rect class="k1 kp" x="5.5" y="32.2" width="19.7" height="3.9" rx="1.95"/><rect class="k1 kp" x="27.3" y="32.2" width="20.7" height="3.9" rx="1.95"/><rect class="k1 kp" x="50.2" y="32.2" width="19.2" height="3.9" rx="1.95"/></g></g>`
   s+=`<g class="a3g"><path class="k dash" d="${pth(rr(18,18,72,24,12).map(p=>P(p[0],p[1],60)))}"/></g>`
   return s}},
 4:{cap:'From research, to a flow, to a working prototype',build(){
   let s=''
   const B=[[0,0],[90,0],[180,0]]
   B.forEach(([x,y],i)=>{s+=shadow(x,y,i==2?44:60,i==2?76:60,i==2?10:8)})
   s+=`<g transform="${plane(0)}"><path class="k dash" d="M62 30H88M152 30H178"/><path class="k" d="M84 26l4 4-4 4M174 26l4 4-4 4"/>
     <text class="tx" x="0" y="84">RESEARCH</text><text class="tx" x="90" y="84">FLOW</text><text class="tx" x="180" y="96">PROTOTYPE</text></g>`
   s+=`<g class="a4a">${block(0,0,60,60,8,0,10)}<g transform="${plane(10)}"><path class="k1" d="M10 12h40M10 20h32M10 28h36M10 36h24"/><rect class="k1" x="34" y="40" width="16" height="12" rx="2"/></g></g>`
   s+=`<g class="a4b">${block(90,0,60,60,8,0,10)}<g transform="${plane(10,90,0)}"><rect class="k1" x="8" y="10" width="16" height="10" rx="2"/><rect class="k1" x="36" y="10" width="16" height="10" rx="2"/><rect class="k1" x="22" y="40" width="16" height="10" rx="2"/><path class="k1" d="M24 15h12M16 20l12 20M44 20l-12 20"/></g></g>`
   s+=`<g class="a4c">${block(180,-8,44,76,10,0,9)}<g class="src" id="src" data-w="44" data-h="76" transform="${plane(9,180,-8)}"><rect class="k1" x="4" y="6" width="36" height="58" rx="5"/><path class="k1" d="M17 70h10M9 14h18M9 22h26M9 30h22"/><rect x="9" y="38" width="26" height="8" rx="4" class="ink"/></g></g>`
   s+=`<g class="a4d"><g transform="translate(${P(30,30,22).join(' ')})"><circle r="5" class="ink"/></g></g>`
   s+=`${spark(...P(226,-24,30),.7)}`+pillBit(...P(-30,70,0),-20)
   return s}}
}

/* a Figma file where two agents build a screen while I direct (flat 276x166) */
const cursor=(cls,fill,label,lw,tcls)=>`<g class="${cls}"><path d="M0 0v9l2.6-2.4 1.8 3.8 1.6-.8-1.8-3.6H7.6z" fill="${fill}" stroke="var(--obj)" stroke-width=".6"/><rect x="7" y="9" width="${lw}" height="8" rx="4" fill="${fill}"/><text class="${tcls}" x="10.5" y="14.8">${label}</text></g>`
function figAgents(){return `<g class="fig2">
 <rect class="scrF" x="0" y="0" width="276" height="166" rx="4"/>
 <path class="s" d="M0 14H276M56 14V166M220 14V166" style="stroke:var(--ink);opacity:.35"/>
 <rect x="6" y="5" width="4" height="4" rx="1" class="inkF"/><rect class="k1" x="14" y="4.5" width="16" height="5" rx="2"/><rect class="k1" x="120" y="4.5" width="36" height="5" rx="2.5"/>
 <circle cx="244" cy="7" r="3" class="inkF"/><circle cx="251" cy="7" r="3" class="o"/><circle cx="258" cy="7" r="3" fill="var(--fig)"/><rect x="264" y="4" width="8" height="6" rx="2" class="inkF"/>
 ${[24,34,44].map(y=>`<rect class="k1" x="7" y="${y-2}" width="4" height="4" rx="1"/><path class="k1" d="M15 ${y}h24"/>`).join('')}
 <g class="gRow1"><rect class="k1" x="14" y="52" width="4" height="4" rx="1"/><path class="k1" d="M22 54h20"/></g>
 <g class="gRow2"><rect class="k1" x="14" y="62" width="4" height="4" rx="1"/><path class="k1" d="M22 64h16"/></g>
 <g class="gRow3"><rect class="k1" x="14" y="72" width="4" height="4" rx="1"/><path class="k1" d="M22 74h18"/></g>
 ${[24,40,56,72].map(y=>`<path class="k1" d="M226 ${y}h14"/><rect class="k1" x="226" y="${y+4}" width="20" height="6" rx="1.5"/><rect class="k1" x="250" y="${y+4}" width="20" height="6" rx="1.5"/>`).join('')}
 <text class="t6" x="72" y="25">Home</text>
 <rect class="k1" x="72" y="28" width="132" height="128" rx="2"/>
 <g class="gHero"><g transform="translate(82 40)"><rect class="o" width="112" height="40" rx="3"/><path class="k1" d="M8 32l20-14 14 10 10-6 22 12"/></g></g>
 <g class="gC1"><g transform="translate(82 90)"><rect class="o" width="52" height="40" rx="3"/></g></g>
 <g class="gC2"><g transform="translate(142 90)"><rect class="o" width="52" height="40" rx="3"/></g></g>
 <g class="gT1"><rect class="inkF" x="90" y="52" width="56" height="3.6" rx="1.8"/></g><g class="gT2"><rect class="inkF" x="90" y="60" width="38" height="2.4" rx="1.2" opacity=".45"/></g>
 <g class="gT3"><path class="k1" d="M90 102h34M90 110h24"/><rect class="inkF" x="90" y="118" width="18" height="6" rx="3"/></g>
 <g class="gT4"><path class="k1" d="M150 102h34M150 110h28"/><rect class="inkF" x="150" y="118" width="18" height="6" rx="3"/></g>
 <g class="gOk"><circle cx="200" cy="36" r="5" fill="var(--fig)"/><path d="M197.6 36l1.7 1.7 3.2-3.4" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>
 ${cursor('agL','var(--ink)','Layout agent',40,'tw')}${cursor('agC','var(--ink)','Copy agent',34,'tw')}${cursor('agD','var(--fig)','Domenico',31,'tb')}
</g>`}
// a slab on a vertical plane facing +v (screens): flat pts mapped by the plane, then extruded backwards
function vslab(pts,s){let lo=pts[0],hi=pts[0];const n=[-s[1],s[0]];pts.forEach(p=>{const d=p[0]*n[0]+p[1]*n[1];if(d<lo[0]*n[0]+lo[1]*n[1])lo=p;if(d>hi[0]*n[0]+hi[1]*n[1])hi=p})
  return `<path class="o" d="${pth(pts.map(p=>[p[0]+s[0],p[1]+s[1]]))}"/><path class="k" d="M${lo.join(' ')}l${s.join(' ')}M${hi.join(' ')}l${s.join(' ')}"/><path class="o" d="${pth(pts)}"/>`}
const ap=(m,[x,y])=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]]
const mx=m=>`matrix(${m.map(n=>+n.toFixed(4)).join(' ')})`
/* the modal itself, being built in Figma by agents (flat 276x166). data-at = second it appears in the 8s loop */
function figModal(){const chip=(x,y,w,at)=>`<g data-at="${at}" data-k="pop"><rect class="k1" x="${x}" y="${y}" width="${w}" height="6" rx="3"/></g>`
  const line=(x,y,w,at,cls='k1')=>`<g data-at="${at}" data-k="type"><path class="${cls}" d="M${x} ${y}h${w}"/></g>`
  const row=(y,at)=>`<g data-at="${at}" data-k="slide"><rect class="k1" x="14" y="${y-2}" width="4" height="4" rx="1"/><path class="k1" d="M22 ${y}h${18}"/></g>`
  return `<g class="fig3">
 <rect class="scrF" x="0" y="0" width="276" height="166" rx="4"/>
 <path class="s" d="M0 14H276M56 14V166M220 14V166" style="stroke:var(--ink);opacity:.35"/>
 <rect x="6" y="5" width="4" height="4" rx="1" class="inkF"/><rect class="k1" x="14" y="4.5" width="16" height="5" rx="2"/><rect class="k1" x="120" y="4.5" width="36" height="5" rx="2.5"/>
 <circle cx="244" cy="7" r="3" class="inkF"/><circle cx="251" cy="7" r="3" class="o"/><circle cx="258" cy="7" r="3" fill="var(--fig)"/><rect x="264" y="4" width="8" height="6" rx="2" class="inkF"/>
 <rect class="k1" x="7" y="20" width="4" height="4" rx="1"/><path class="k1" d="M15 22h30"/>
 ${row(32,.5)}${row(42,2.1)}${row(52,2.9)}${row(62,3.7)}${row(72,4.7)}
 ${[24,40,56,72].map(y=>`<path class="k1" d="M226 ${y}h14"/><rect class="k1" x="226" y="${y+4}" width="20" height="6" rx="1.5"/><rect class="k1" x="250" y="${y+4}" width="20" height="6" rx="1.5"/>`).join('')}
 <text class="t6" x="92" y="19">Modal / My workflow</text>
 <g data-at=".3" data-k="draw"><rect class="o" x="92" y="22" width="92" height="140" rx="6"/></g>
 <g data-at="1.3" data-k="type"><text class="tt" x="99" y="35">My workflow</text></g>
 <g data-at="1.6" data-k="pop"><circle class="k1" cx="176" cy="32.5" r="4"/><path class="k1" d="M174.5 31l3 3M177.5 31l-3 3"/></g>
 ${line(99,45,34,1.9,'k')}${chip(99,49,22,2.0)}${chip(123,49,16,2.1)}${chip(141,49,20,2.2)}${chip(163,49,14,2.3)}${chip(99,57,18,2.4)}${chip(119,57,22,2.5)}
 ${line(99,68,78,2.6,'s')}
 ${line(99,76,30,2.7,'k')}${chip(99,80,18,2.8)}${chip(119,80,28,2.9)}${chip(149,80,12,3.0)}${chip(99,88,22,3.1)}${chip(123,88,24,3.2)}
 ${line(99,99,78,3.3,'s')}
 ${line(99,107,40,3.5,'k')}${line(99,113,76,3.7)}${line(99,118,64,3.9)}
 ${line(99,126,78,4.3,'s')}
 ${line(99,134,38,4.6,'k')}${line(99,140,72,4.8)}${line(99,145,56,5.0)}
 <g data-at="5.4" data-k="pop"><rect class="inkF" x="152" y="150" width="26" height="7" rx="3.5"/></g>
 <g data-at="6.3" data-k="pop"><circle cx="186" cy="22" r="5" fill="var(--fig)"/><path d="M183.6 22l1.7 1.7 3.2-3.4" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>
 ${cursor('cuL','var(--ink)','Layout agent',40,'tw')}${cursor('cuC','var(--ink)','Copy agent',34,'tw')}${cursor('cuD','var(--fig)','Domenico',31,'tb')}
</g>`}
const PATHS={cuL:[[0,150,150],[.2,92,22],[1.1,184,160],[2.3,100,68],[3.2,100,99],[4.2,100,126],[5.2,236,120]],
  cuC:[[1.1,236,40],[1.3,100,36],[1.9,100,46],[2.5,150,58],[2.7,100,77],[3.2,150,90],[3.5,100,108],[3.9,150,119],[4.6,100,135],[5.0,150,146],[5.4,165,154],[6.0,236,130]],
  cuD:[[5.5,262,150],[6.2,182,24],[7.4,182,24]]}
// run the build sequence with WAAPI so every piece can have its own moment in one shared 8s loop
function runSeq(root){const L=8,f=s=>Math.min(Math.max(s/L,0),1)
  const K={pop:[{transform:'scale(.4)',opacity:0},{transform:'none',opacity:1}],type:[{transform:'scaleX(0)',opacity:1},{transform:'none',opacity:1}],draw:[{transform:'scale(0)',opacity:1},{transform:'none',opacity:1}],slide:[{transform:'translateX(-4px)',opacity:0},{transform:'none',opacity:1}]}
  root.querySelectorAll('[data-at]').forEach(el=>{const a=+el.dataset.at,k=K[el.dataset.k],d=el.dataset.k==='draw'?.8:el.dataset.k==='type'?.25:.3
    el.style.transformOrigin=el.dataset.k==='pop'?'50% 50%':'0 0'
    el.animate([{...k[0],offset:0},{...k[0],offset:f(a)},{...k[1],offset:f(a+d),easing:'linear'},{...k[1],offset:.92},{...k[1],opacity:0,offset:.97},{...k[1],opacity:0,offset:1}].map((x,i)=>i===1?{...x,easing:'cubic-bezier(.32,.72,0,1)'}:x),{duration:L*1000,iterations:Infinity})})
  Object.entries(PATHS).forEach(([c,pts])=>{const el=root.querySelector('.'+c);if(!el)return;const fr=[{transform:`translate(${pts[0][1]}px,${pts[0][2]}px)`,opacity:0,offset:0}]
    pts.forEach(([s,x,y],i)=>fr.push({transform:`translate(${x}px,${y}px)`,opacity:1,offset:f(s+(i?0:.01)),easing:'cubic-bezier(.32,.72,0,1)'}))
    const last=pts[pts.length-1];fr.push({transform:`translate(${last[1]}px,${last[2]}px)`,opacity:1,offset:Math.max(f(last[0])+.01,.9)},{transform:`translate(${last[1]}px,${last[2]}px)`,opacity:0,offset:.97},{transform:`translate(${last[1]}px,${last[2]}px)`,opacity:0,offset:1})
    fr.sort((a,b)=>a.offset-b.offset);el.animate(fr,{duration:L*1000,iterations:Infinity})})}
OPT[5]={cap:'Agents build this very modal, I sign it off. Click to open it',build(){
  const W=170,D=114,LW=170,LH=108,K=.18,C=.98
  const lidPt=(x,y)=>P(x,-(LH-y)*K,(LH-y)*C+6),o=lidPt(0,0),ax=lidPt(1,0),ay=lidPt(0,1),M=[ax[0]-o[0],ax[1]-o[1],ay[0]-o[0],ay[1]-o[1],o[0],o[1]]
  let s=shadow(0,0,W,D,8)+block(0,0,W,D,8,0,6)
  let keys='';for(let r=0;r<5;r++)for(let c=0;c<12;c++)keys+=`<rect class="k1" x="${16+c*12}" y="${14+r*10}" width="${c===11&&r>0?8:10}" height="8" rx="2"/>`
  s+=`<g transform="${plane(6)}">${keys}<rect class="k1" x="52" y="62" width="66" height="8" rx="2"/><rect class="k1" x="58" y="78" width="54" height="30" rx="4"/></g>`
  s+=vslab(rr(0,0,LW,LH,7).map(p=>ap(M,p)),P(0,-4,0))
  const sw=LW-14,sh=LH-14
  s+=`<g transform="${mx(M)}"><g class="src" id="src" data-w="${sw}" data-h="${sh}" transform="translate(7 7)"><g transform="scale(${sw/276} ${sh/166})">${figModal()}</g></g><rect x="${LW/2-10}" y="1.5" width="20" height="3.4" rx="1.7" class="inkF"/></g>`
  return s}}
OPT[6]={cap:'A big canvas: agents build the screen, I direct',build(){
  const SW=220,SH=134,v=40,base=74,o=P(0,v,0),M=[.866,.5,0,1,o[0],o[1]]
  let s=shadow(76,26,70,40,10)+block(76,26,70,40,10,0,3)
  // neck: a slim aluminium arm rising behind the panel
  s+=block(102,30,18,6,2,3,base+22)
  s+=shadow(36,84,120,34,5,-6,4)+block(36,84,120,34,5,0,3)+`<g transform="${plane(3)}">${[...Array(4)].map((_,r)=>[...Array(12)].map((_,c)=>`<rect class="k1" x="${40+c*9.6}" y="${88+r*7}" width="${c===11&&r?5:8}" height="5.5" rx="1.5"/>`).join('')).join('')}</g>`
  s+=shadow(166,86,14,24,7,-5,3)+block(166,86,14,24,7,0,4)
  const pts=rr(0,-SH-base,SW,SH,8).map(p=>ap(M,[p[0]+1,p[1]]))
  s+=vslab(pts,P(0,-6,0))
  s+=`<g transform="${mx(M)}"><g class="src" id="src" data-w="${SW-12}" data-h="${SH-12}" transform="translate(7 ${-SH-base+6})"><g transform="scale(${(SW-12)/276} ${(SH-12)/166})">${figAgents()}</g></g></g>`
  return s}}
OPT[7]={cap:'The kit, standing. The card pops out to explore',build(){
  const TW=190,TH=140,K=.14,C=.99,base=10,v0=40
  // a face leaning back slightly; t lifts a piece towards you
  const Mv=t=>{const pos=(x,y)=>P(x,v0+t-(TH-y)*K,base+(TH-y)*C),o=pos(0,0),a=pos(1,0),b=pos(0,1);return[a[0]-o[0],a[1]-o[1],b[0]-o[0],b[1]-o[1],o[0],o[1]]}
  const face=(x,y,w,h,r,tt)=>vslab(rr(x,y,w,h,r).map(p=>ap(Mv(tt),p)),P(0,-tt+.01,0).map((n,i)=>n-P(0,0,0)[i]))
  const on=(tt,inner,x=0,y=0)=>`<g transform="${mx(Mv(tt))}"><g transform="translate(${x} ${y})">${inner}</g></g>`
  let s=shadow(-8,v0-34,TW+16,52,6)
  // the stand behind it
  const top=ap(Mv(-10),[TW/2,24]),foot=P(TW/2,v0-34,0)
  s+=`<path class="k" d="M${top.join(' ')}L${foot.join(' ')}" stroke-width="3"/>`+block(TW/2-14,v0-40,28,10,4,0,4)
  s+=block(-8,v0-6,TW+16,18,4,0,base)
  s+=vslab(rr(0,0,TW,TH,16).map(p=>ap(Mv(0),p)),[8.66,-5])
  s+=on(0,`<rect class="s" x="8" y="8" width="${TW-16}" height="${TH-16}" rx="10"/>`)
  s+=face(16,16,80,26,13,6)+on(6,`<path class="k1" d="M36 29h40"/>`)
  s+=face(112,16,62,26,13,5)+`<g class="a3k">${face(116,19,20,20,10,11)}</g>`
  s+=face(126,58,40,40,20,8)+on(8,`<circle class="k1" cx="146" cy="72" r="6"/><path class="k1" d="M134 92c3-8 21-8 24 0"/>`)
  s+=`<g class="a7c">${face(16,54,92,70,10,10)}<g transform="${mx(Mv(10))}"><g class="src" id="src" data-w="92" data-h="70" transform="translate(16 54)"><rect x="0" y="0" width="92" height="70" rx="10" fill="none"/>
      <rect class="k1" x="10" y="10" width="34" height="26" rx="4"/><path class="k1" d="M10 30l10-9 8 6 6-4 10 7"/><path class="k" d="M52 14h30"/><path class="k1" d="M52 24h24M10 46h70M10 54h50"/></g></g></g>`
  s+=`<g class="a3r">${spark(...ap(Mv(16),[118,50]),.8)}</g>${star(...ap(Mv(16),[118,50]),7)}`
  s+=`<g class="a3g"><path class="k dash" d="${pth(rr(112,-36,62,22,11).map(p=>ap(Mv(6),p)))}"/></g>`
  s+=pillBit(...P(TW+30,v0+10,0),30)+pillBit(...P(-30,v0+20,0),-20)
  return s}}
const svg=$('#obj'),btn=$('#objBtn')
function show(o){
  host.querySelectorAll('[data-o]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o==o))
  svg.removeAttribute('viewBox');svg.innerHTML=`<g class="float">${OPT[o].build()}</g>`;runSeq(svg.querySelector('.src')||svg)
  const bb=svg.getBBox();svg.setAttribute('viewBox',`${(bb.x-24).toFixed(1)} ${(bb.y-28).toFixed(1)} ${(bb.width+48).toFixed(1)} ${(bb.height+48).toFixed(1)}`)
  $('#cap').textContent=OPT[o].cap;const src=$('#src'),cl=src.cloneNode(true);cl.querySelectorAll('.cuL,.cuC,.cuD').forEach(n=>n.remove());$('#ghost').innerHTML=`<svg viewBox="0 0 ${src.dataset.w} ${src.dataset.h}" preserveAspectRatio="none">${cl.innerHTML}</svg>`}
host.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>show(b.dataset.o))
show('3')
const io=new IntersectionObserver(es=>es.forEach(e=>{svg.classList.toggle('paused',!e.isIntersecting);svg.getAnimations({subtree:true}).forEach(a=>e.isIntersecting?a.play():a.pause())}),{rootMargin:'80px'});io.observe(btn)

/* ---------- modal: the object's face lifts off and unfolds into the card ---------- */
const modal=$('#modal'),dim=$('#dim'),card=$('#mcard'),gh=$('#ghost')
let state='closed',anims=[]
function quad(){const g=$('#src'),m=g.getScreenCTM(),w=+g.dataset.w,h=+g.dataset.h,pt=(x,y)=>{const p=new DOMPoint(x,y).matrixTransform(m);return[p.x,p.y]};return[pt(0,0),pt(w,0),pt(0,h)]}
function flatRect(){modal.style.transform='none';const w=modal.offsetWidth,h=modal.offsetHeight,L=(innerWidth-w)/2,T=(innerHeight-h)/2;modal.style.left=L+'px';modal.style.top=T+'px';return{w,h,L,T}}
function cropH(r){const s=$('#src');if(!s.dataset.crop)return r.h;return Math.min(r.h,r.w*s.dataset.h/s.dataset.w)}
function fromM(r,lift=0){const[S0,S1,S2]=quad(),hh=cropH(r);return `matrix(${(S1[0]-S0[0])/r.w},${(S1[1]-S0[1])/r.w},${(S2[0]-S0[0])/hh},${(S2[1]-S0[1])/hh},${S0[0]-r.L},${S0[1]-r.T-lift})`}
function clipKF(r,open){const hh=cropH(r);if(hh>=r.h)return null;const a={clipPath:`inset(0px 0px ${r.h-hh}px 0px round 24px)`},b={clipPath:'inset(0px 0px 0px 0px round 24px)'};return open?[a,{...a,offset:.42,easing:E.out},b]:[{...b,easing:E.inout},{...a,offset:.45},a]}
function open(){
  if(state==='open'||state==='opening')return
  if(state==='closing'&&anims.length){anims.forEach(a=>a.reverse());state='opening';anims[0].onfinish=done;return}
  card.scrollTop=0;const r=flatRect();state='opening';const gc=$('#src').dataset.crop;gh.style.bottom=gc?'auto':'';gh.style.height=gc?(cropH(r)+2)+'px':''
  modal.style.visibility='visible';modal.setAttribute('aria-hidden','false');modal.classList.add('open');root.style.overflow='hidden';btn.classList.add('flying');dim.style.pointerEvents='auto'
  if(RM()){finish();return}
  anims=[modal.animate([{transform:fromM(r)},{transform:fromM(r,40),offset:.3,easing:E.inout},{transform:'none'}],{duration:760,easing:E.out,fill:'both'}),
    card.animate([{borderRadius:'10px'},{borderRadius:'24px'}],{duration:760,easing:E.out,fill:'both'}),
    gh.animate([{opacity:1},{opacity:1,offset:.22},{opacity:0,offset:.42},{opacity:0}],{duration:760,easing:'linear',fill:'both'}),
    dim.animate([{opacity:0},{opacity:1}],{duration:560,easing:E.out,fill:'both'})]
  const ck=clipKF(r,true);if(ck)anims.push(card.animate(ck,{duration:900,easing:'linear',fill:'both'}))
  anims[ck?anims.length-1:0].onfinish=done}
function done(){state==='opening'?finish():finishClose()}
function finish(){state='open';anims.forEach(a=>a.cancel());anims=[];modal.style.transform='none';dim.style.opacity=1;$('#mx').focus({preventScroll:true})}
function close(){
  if(state==='closed'||state==='closing')return
  if(state==='opening'&&anims.length){anims.forEach(a=>a.reverse());state='closing';anims[0].onfinish=done;return}
  state='closing';modal.classList.remove('open')
  if(RM()){finishClose();return}
  const r=flatRect(),M=fromM(r)
  anims=[modal.animate([{transform:'none'},{transform:M}],{duration:460,easing:E.inout,fill:'both'}),
    card.animate([{borderRadius:'24px'},{borderRadius:'10px'}],{duration:460,easing:E.inout,fill:'both'}),
    gh.animate([{opacity:0},{opacity:0,offset:.3},{opacity:1,offset:.75},{opacity:1}],{duration:460,easing:'linear',fill:'both'}),
    dim.animate([{opacity:1},{opacity:0}],{duration:400,easing:E.out,fill:'both'})]
  const ck=clipKF(r,false);if(ck)anims.push(card.animate(ck,{duration:460,easing:'linear',fill:'both'}))
  anims[0].onfinish=done}
function finishClose(){state='closed';anims.forEach(a=>a.cancel());anims=[];modal.style.visibility='hidden';modal.setAttribute('aria-hidden','true');modal.classList.remove('open');dim.style.opacity=0;dim.style.pointerEvents='none';root.style.overflow='';btn.classList.remove('flying');btn.focus({preventScroll:true})}
btn.onclick=open;$('#mx').onclick=close;dim.onclick=close;const stopBg=e=>{if(state!=='closed'&&!card.contains(e.target))e.preventDefault()};dim.addEventListener('wheel',stopBg,{passive:false});dim.addEventListener('touchmove',stopBg,{passive:false})
const onKey=e=>{if(e.key==='Escape')close()};addEventListener('keydown',onKey)
const onRs=()=>{if(state==='open')flatRect()};addEventListener('resize',onRs)
// paint the card once, nearly invisible, so the first tap doesn't pay for it
;(window.requestIdleCallback||setTimeout)(()=>{if(state!=='closed')return;const r=flatRect();modal.style.opacity='.002';modal.style.transform=fromM(r);modal.style.visibility='visible';modal.classList.add('open')
  requestAnimationFrame(()=>requestAnimationFrame(()=>{if(state==='closed'){modal.style.visibility='hidden';modal.classList.remove('open');modal.style.transform=''}modal.style.opacity=''}))},{timeout:2000})
return ()=>{try{io.disconnect()}catch(e){};removeEventListener('keydown',onKey);removeEventListener('resize',onRs);try{anims.forEach(a=>a.cancel())}catch(e){};if(state!=='closed')root.style.overflow=''}
}

const KEEP = new Map()

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function WorkflowKit(props) {
    const {
        title = "My workflow",
        heading = "Crafting end-to-end experiences for complex, data-heavy products.",
        body = "I like owning a product area end to end, working in a small team, with numbers I can move. I want to be close to users, engineers and to see what I design reach production quickly.",
        button = "View experiments",
        link = "/experiments",
        section = false,
        style,
    } = props
    const ref = useRef(null)
    useEffect(() => {
        const host = ref.current
        if (!host) return
        let st = document.getElementById("wk-css")
        if (!st) {
            st = document.createElement("style")
            st.id = "wk-css"
            document.head.appendChild(st)
            // fonts: Inter, JetBrains Mono and Caveat are served by the site itself (globals.css, about/page.tsx),
            // so the Google Fonts link the Framer version adds here is left out
        }
        if (st.textContent !== CSS) st.textContent = CSS
        const key = JSON.stringify([title, heading, body, button, link, section])
        // Framer can unmount and remount the component (theme switch, breakpoint, preview reload).
        // Reuse the running kit when the same content comes back, instead of rebuilding it mid-switch.
        let kit = (KEEP.get(key) || []).pop()
        if (kit) clearTimeout(kit.timer)
        else {
            const inner = document.createElement("div")
            inner.style.display = "contents"
            // by default only the motion: the text column comes from the page itself
            if (section) inner.innerHTML = STAGE
            else {
                const tmp = document.createElement("div")
                tmp.innerHTML = STAGE
                inner.innerHTML = tmp.querySelector(".stage").outerHTML
            }
            const portal = document.createElement("div")
            portal.className = "wk"
            portal.innerHTML = MODAL
            const T = { title, heading, body, button }
            for (const el of [inner, portal]) {
                el.querySelectorAll("a[data-link]").forEach((a) => a.setAttribute("href", link))
                el.querySelectorAll("[data-t]").forEach((n) => (n.textContent = T[n.dataset.t] ?? n.textContent))
            }
            document.body.appendChild(portal)
            // attach before mounting: the kit measures its drawing (getBBox) on mount
            host.appendChild(inner)
            let stop = null
            try { stop = mountKit(inner, portal) } catch (e) {}
            kit = { inner, portal, stop, timer: 0 }
        }
        host.appendChild(kit.inner)
        const portal = kit.portal
        const theme = () => {
            const engine = !!document.documentElement.dataset.theme
            const d = !engine && isDark(host)
            for (const el of [host, portal]) {
                el.classList.toggle("wk-dark", !engine && d)
                el.classList.toggle("wk-light", !engine && !d)
            }
        }
        theme()
        const mo = new MutationObserver(theme)
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-theme-force", "class", "style"] })
        const mq = matchMedia("(prefers-color-scheme: dark)")
        mq.addEventListener("change", theme)
        const t = setInterval(() => { if (!document.documentElement.dataset.theme) theme() }, 1000)
        return () => {
            mo.disconnect()
            mq.removeEventListener("change", theme)
            clearInterval(t)
            const k = kit
            const list = KEEP.get(key) || []
            list.push(k)
            KEEP.set(key, list)
            // not reused within a second: tear it down for good
            k.timer = setTimeout(() => {
                const l = KEEP.get(key) || []
                const i = l.indexOf(k)
                if (i >= 0) l.splice(i, 1)
                if (!l.length) KEEP.delete(key)
                try { k.stop && k.stop() } catch (e) {}
                k.portal.remove()
                k.inner.remove()
            }, 1000)
        }
    }, [title, heading, body, button, link, section])
    return <div ref={ref} className="wk" data-host="" style={{ ...style, position: "relative", width: "100%" }} />
}

addPropertyControls(WorkflowKit, {
    section: { type: ControlType.Boolean, title: "Text column", defaultValue: false, enabledTitle: "Show", disabledTitle: "Hide" },
    title: { type: ControlType.String, hidden: (p) => !p.section, title: "Title", defaultValue: "My workflow" },
    heading: { type: ControlType.String, hidden: (p) => !p.section, title: "Heading", displayTextArea: true, defaultValue: "Crafting end-to-end experiences for complex, data-heavy products." },
    body: { type: ControlType.String, hidden: (p) => !p.section, title: "Text", displayTextArea: true, defaultValue: "I like owning a product area end to end, working in a small team, with numbers I can move. I want to be close to users, engineers and to see what I design reach production quickly." },
    button: { type: ControlType.String, hidden: (p) => !p.section, title: "Button", defaultValue: "View experiments" },
    link: { type: ControlType.Link, title: "Button link", defaultValue: "/experiments" },
})
