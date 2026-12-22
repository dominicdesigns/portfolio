"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

/* Four corners: an interactive 3D model of Domenico's flat, used as the homepage hero.
   The room itself is one script (public/scene/four-corners.js, built on three.js r128).
   This component paints the intro text straight away, shows the dots loader in the room area,
   mounts the scene once the page has loaded, then hands the text over to the scene. */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HERO_CASES, HERO_LAYOUT, HERO_TEXTS } from "@/content/hero";
import { runLoader } from "./loader";
import "@/styles/hero.css";

const THREE_URL = "/scene/three.r128.min.js";
const SCENE_URL = "/scene/four-corners.js";
const ASSETS = {
  // photo wall, left to right: Running in NYC, Wanderess, 5 Lakes
  "img/a5.jpg": "/scene/img/a5.jpg",
  "img/a2.jpg": "/scene/img/a2.jpg",
  "img/p3.jpg": "/scene/img/p3.jpg",
};

const pending: Record<string, Promise<void>> = {};
function loadScript(src: string): Promise<void> {
  if (!pending[src]) {
    pending[src] = new Promise<void>((resolve, reject) => {
      const el = document.createElement("script");
      el.src = src;
      el.async = true;
      el.onload = () => resolve();
      el.onerror = () => {
        delete pending[src];
        reject(new Error("Could not load " + src));
      };
      document.head.appendChild(el);
    });
  }
  return pending[src];
}

function preload(src: string) {
  if (document.querySelector('link[rel="preload"][href="' + src + '"]')) return;
  const l = document.createElement("link");
  l.rel = "preload";
  l.as = "script";
  l.href = src;
  document.head.appendChild(l);
}

/* the room is heavy to build: start once the page has loaded and the browser is idle */
function afterLoad(): Promise<void> {
  return new Promise((resolve) => {
    const w = window as any;
    const idle = () =>
      w.requestIdleCallback ? w.requestIdleCallback(() => resolve(), { timeout: 1500 }) : setTimeout(resolve, 200);
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
  });
}

/* resolves once the page's slide-in (PageSwipe) has finished, then waits for an idle moment */
async function settledPage(): Promise<void> {
  const root = document.getElementById("page-root");
  const running = root?.getAnimations?.() ?? [];
  if (!running.length) return;
  await Promise.all(running.map((a) => a.finished.catch(() => undefined)));
  await new Promise<void>((resolve) => {
    const w = window as any;
    if (w.requestIdleCallback) w.requestIdleCallback(() => resolve(), { timeout: 400 });
    else setTimeout(resolve, 60);
  });
}

/* staggered heading: the sentence follows straight after the name's two words */
const SUB_DELAY = 120;
const wordCount = (text: string) => String(text || "").split(/\s+/).filter(Boolean).length;
const wordStep = (text: string) => Math.max(24, Math.min(60, 640 / Math.max(1, wordCount(text))));
/* time of the page's first paint: the heading's CSS animation started then, before any script ran */
function paintedAt(): number | null {
  try {
    const p = performance.getEntriesByType("paint");
    const e = p.find((x) => x.name === "first-contentful-paint") || p.find((x) => x.name === "first-paint");
    return e ? e.startTime : null;
  } catch {
    return null;
  }
}

function Stagger({ text }: { text: string }) {
  let n = 0;
  return (
    <>
      {String(text || "")
        .split(/(\s+)/)
        .map((part, k) =>
          /^\s+$/.test(part) || !part ? (
            part ? " " : null
          ) : (
            <span key={k} className="fc-st-w fc-st-c" aria-hidden="true" style={{ ["--i" as string]: n++ } as CSSProperties}>
              {part}
            </span>
          ),
        )}
    </>
  );
}

/* the scene draws its own copy of the heading; split it the same way */
function splitHeading(el: HTMLElement | null) {
  if (!el || el.querySelector(".fc-st-c")) return;
  const text = el.textContent || "";
  el.setAttribute("aria-label", text);
  el.textContent = "";
  let n = 0;
  text.split(/(\s+)/).forEach((part) => {
    if (!part) return;
    if (/^\s+$/.test(part)) {
      el.appendChild(document.createTextNode(" "));
      return;
    }
    const w = document.createElement("span");
    w.className = "fc-st-w";
    w.setAttribute("aria-hidden", "true");
    for (const ch of Array.from(part)) {
      const c = document.createElement("span");
      c.className = "fc-st-c";
      c.style.setProperty("--i", String(n++));
      w.appendChild(c).textContent = ch;
    }
    el.appendChild(w);
  });
}

function DotsLoader({
  ready,
  region,
  onDone,
  bleed,
}: {
  ready: boolean;
  region: (el: HTMLElement) => [number, number];
  onDone: () => void;
  bleed: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null),
    cvRef = useRef<HTMLCanvasElement>(null),
    hudRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef(ready),
    regionRef = useRef(region),
    doneRef = useRef(onDone);
  useEffect(() => {
    readyRef.current = ready;
    regionRef.current = region;
    doneRef.current = onDone;
  });
  useEffect(() => {
    if (!wrapRef.current || !cvRef.current || !hudRef.current) return;
    return runLoader(wrapRef.current, cvRef.current, hudRef.current, {
      ready: () => readyRef.current,
      region: (el) => regionRef.current(el),
      onDone: () => doneRef.current(),
    });
  }, []);
  return (
    <div
      ref={wrapRef}
      style={{ position: "absolute", left: 0, right: 0, top: -Math.max(0, bleed || 0), bottom: 0, pointerEvents: "none" }}
    >
      <canvas
        ref={cvRef}
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
      />
      <div ref={hudRef} className="fch" role="status" aria-live="polite">
        <div className="pct">0%</div>
        <div className="lbl">Laying the floor</div>
        <div className="track">
          <div className="fill" />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const { gutter, topInset, roomTop, roomTopPhone, roomBottom, headroom } = HERO_LAYOUT;
  const texts = HERO_TEXTS;
  const mountRef = useRef<HTMLDivElement>(null);
  const preRef = useRef<HTMLDivElement>(null);
  const optsRef = useRef<any>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [loaderGone, setLoaderGone] = useState(false);
  const hLoading = useRef(true);
  const swapWait = useRef<(() => void) | null>(null);
  /* when the heading's blur-in ends, measured from the first paint */
  const introEnd = useRef(0);

  /* phones and small tablets: the room sits centred between the header bar and the intro text */
  const effectiveTop = () => {
    const el = mountRef.current;
    return el && el.getBoundingClientRect().width < 900 ? roomTopPhone : roomTop;
  };
  const endLoader = () => {
    hLoading.current = false;
    setLoaderGone(true);
    const f = swapWait.current;
    swapWait.current = null;
    if (f) f();
  };
  const region = (el: HTMLElement): [number, number] => {
    const lr = el.getBoundingClientRect(),
      root = mountRef.current;
    if (!root) return [0, lr.height];
    const rr = root.getBoundingClientRect();
    let a = rr.top + effectiveTop();
    /* the site header bar, near the top of the hero */
    document.querySelectorAll("nav").forEach((n) => {
      const nr = n.getBoundingClientRect();
      if (nr.height && nr.top >= rr.top - 8 && nr.bottom < rr.top + 200 && nr.bottom > a) a = nr.bottom;
    });
    let b = rr.bottom;
    const pc = preRef.current?.querySelector(".c") as HTMLElement | null;
    if (pc) {
      const pr = pc.getBoundingClientRect();
      if (pr.height) b = pr.top;
    }
    return b - a > 160 ? [a - lr.top, b - lr.top] : [rr.top - lr.top, rr.bottom - lr.top];
  };

  useEffect(() => {
    if (state !== "ready") return;
    const t = setTimeout(endLoader, 15000); /* safety net: the loader removes itself once the room has risen in */
    return () => clearTimeout(t);
  }, [state]);

  useEffect(() => {
    let cancelled = false;
    let scene: any = null;
    let cleanupSwap: (() => void) | null = null;
    const total = SUB_DELAY + wordCount(texts.subIdle) * wordStep(texts.subIdle) + 750;
    const painted = paintedAt();
    introEnd.current = (painted ?? performance.now()) + total;

    const run = async () => {
      try {
        const w = window as any;
        await afterLoad();
        if (cancelled) return;
        if (!w.THREE) {
          preload(THREE_URL);
          preload(SCENE_URL);
        }
        if (!w.THREE) await loadScript(THREE_URL);
        if (!w.FourCorners) await loadScript(SCENE_URL);
        /* building the room is heavy work: start it once the heading has finished, so neither stutters */
        const untilIntro = introEnd.current - performance.now();
        if (untilIntro > 0) await new Promise((r) => setTimeout(r, untilIntro));
        /* coming back from a case study, the page is still sliding in: let it finish first,
           or the room's build freezes the slide halfway */
        await settledPage();
        if (cancelled || !mountRef.current) return;
        scene = w.FourCorners.mount(
          mountRef.current,
          (optsRef.current = {
            texts,
            assets: ASSETS,
            theme: "auto",
            showCopy: true,
            topInset,
            gutter,
            roomTop: effectiveTop(),
            roomBottom,
            bleedTop: headroom,
            rug: "oatrect",
            cases: HERO_CASES,
            night: "auto",
            loader: false,
            copyNow: true,
            onReady: () => {
              if (!cancelled) setState("ready");
            },
          }),
        );
        const host = mountRef.current;
        /* the visible intro stays while the loader covers the room; the room's copy takes over once the room has risen in */
        const realSwap = () => {
          if (cancelled) return;
          if (hLoading.current) {
            swapWait.current = realSwap;
            return;
          }
          host.classList.remove("fc-staging");
          if (preRef.current) preRef.current.style.visibility = "hidden";
        };
        /* the intro that blurred in first stays exactly where it is; the scene's copy only takes over when the
           scene changes the text (an activity starts) or the window is resized */
        const swap = () => {
          if (cancelled) return;
          const copy = host.querySelector(".copy") as HTMLElement | null;
          if (!copy || !preRef.current) return realSwap();
          const text = () => (copy.textContent || "").replace(/\s+/g, " ").trim();
          const first = text();
          host.classList.add("fc-staging");
          const mo = new MutationObserver(() => {
            if (text() === first) return;
            done();
            realSwap();
          });
          mo.observe(copy, { childList: true, subtree: true, characterData: true });
          const w0 = window.innerWidth,
            h0 = window.innerHeight;
          const onResize = () => {
            if (Math.abs(window.innerWidth - w0) < 2 && Math.abs(window.innerHeight - h0) < 120) return; // the phone's address bar
            done();
            realSwap();
          };
          const done = () => {
            mo.disconnect();
            window.removeEventListener("resize", onResize);
          };
          window.addEventListener("resize", onResize, { passive: true });
          cleanupSwap = done;
        };
        const handoff = () => {
          if (cancelled) return;
          const sceneHi = host.querySelector(".copy .hi") as HTMLElement | null;
          splitHeading(sceneHi);
          const preC = preRef.current?.querySelector(".c") as HTMLElement | null;
          const preHi = preC?.querySelector(".hi") as HTMLElement | null;
          if (!sceneHi || !preC || !preHi) return swap();
          const a = preHi.getBoundingClientRect(),
            b = sceneHi.getBoundingClientRect();
          const dx = b.left - a.left,
            dy = b.top - a.top;
          if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return swap();
          /* the two layouts differ slightly on small screens: glide there, then swap */
          preC.style.transition = "transform .45s cubic-bezier(.2,.65,.3,1)";
          preC.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
          setTimeout(swap, 470);
        };
        const wait = introEnd.current - performance.now();
        if (wait > 0) {
          host.classList.add("fc-staging");
          setTimeout(handoff, wait);
        } else handoff();
      } catch {
        if (!cancelled) {
          hLoading.current = false;
          setState("failed");
        }
      }
    };
    run();

    /* crossing the phone breakpoint (rotation, window resize) switches the room's top space and re-frames the scene */
    const reframe = () => {
      const o = optsRef.current;
      if (!o) return;
      const v = effectiveTop();
      if (o.roomTop === v) return;
      o.roomTop = v;
      const s = (window as any).__scene;
      if (s?.size && s.renderer && mountRef.current?.contains(s.renderer.domElement)) {
        s.size();
        s.render();
      }
    };
    addEventListener("resize", reframe);

    const mount = mountRef.current;
    const pre = preRef.current;
    return () => {
      cancelled = true;
      removeEventListener("resize", reframe);
      cleanupSwap?.();
      swapWait.current = null;
      scene?.destroy();
      if (pre) {
        pre.style.visibility = "";
        const c = pre.querySelector(".c") as HTMLElement | null;
        if (c) {
          c.style.transition = "";
          c.style.transform = "";
        }
      }
      mount?.classList.remove("fc-staging");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const step = wordStep(texts.subIdle) + "ms";
  return (
    <div style={{ position: "absolute", inset: 0, minHeight: 320, overflow: "visible" }}>
      <div
        ref={mountRef}
        data-fc-loading={loaderGone ? undefined : ""}
        style={{ position: "absolute", inset: 0, isolation: loaderGone ? undefined : "isolate" }}
      />
      <div
        ref={preRef}
        className="fc-pre"
        style={{ ["--g" as string]: gutter + "px", ["--gn" as string]: gutter + "px" } as CSSProperties}
      >
        <div className="c">
          <h1 className="hi" aria-label={texts.title} style={{ ["--s" as string]: step } as CSSProperties}>
            <Stagger text={texts.title} />
          </h1>
          <p
            className="sub"
            style={{ ["--s" as string]: step, ["--b" as string]: SUB_DELAY + "ms" } as CSSProperties}
          >
            {/* screen readers read the whole sentence once; the animated words are hidden from them */}
            <span className="sr-only">{texts.subIdle}</span>
            <Stagger text={texts.subIdle} />
          </p>
          <p className="hint">{texts.hint}</p>
        </div>
      </div>
      {!loaderGone &&
        (state === "failed" ? (
          <div className="fc-failed">The 3D scene could not load here.</div>
        ) : (
          <DotsLoader ready={state === "ready"} region={region} bleed={headroom} onDone={endLoader} />
        ))}
    </div>
  );
}
