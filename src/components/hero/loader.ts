/* eslint-disable @typescript-eslint/no-explicit-any */
/* Loading view for the 3D room: a room of dots on the flat's real floor plan builds up with a percentage,
   then the dots glide onto the real room and it rises in through them. Ported as is from the Framer component. */

function pageBg(el: HTMLElement | null): string {
  let e: HTMLElement | null = el;
  while (e) {
    const c = getComputedStyle(e).backgroundColor;
    if (c && c !== "transparent" && !/rgba\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(c)) return c;
    e = e.parentElement;
  }
  return getComputedStyle(document.body).backgroundColor || "#0f0f0f";
}

export function runLoader(
  wrap: HTMLDivElement,
  cv: HTMLCanvasElement,
  hud: HTMLDivElement,
  o: { ready: () => boolean; region: (el: HTMLElement) => [number, number]; onDone: () => void },
) {
  const w = window as any;
  const ctx = cv.getContext("2d");
  if (!ctx) {
    o.onDone();
    return () => {};
  }
  const RM = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const pctEl = hud.querySelector(".pct") as HTMLElement,
    lblEl = hud.querySelector(".lbl") as HTMLElement,
    fillEl = hud.querySelector(".fill") as HTMLElement;
  const BG = pageBg(wrap);
  /* reveal the scene itself, so the page glow stays visible through the loader */
  const host = wrap.parentElement;
  const reveal = (mask: string) => host?.style.setProperty("--fc-reveal", mask);
  const lum = (c: string) => {
    const m = c.match(/\d+(\.\d+)?/g);
    if (!m || m.length < 3) return 0;
    return (0.2126 * +m[0] + 0.7152 * +m[1] + 0.0722 * +m[2]) / 255;
  };
  const NIGHT = lum(BG) < 0.5;
  const LBL: [number, string][] = [
    [0, "Laying the floor"],
    [0.4, "Raising the walls"],
    [0.7, "Moving in the furniture"],
    [0.92, NIGHT ? "Turning on the lights" : "Opening the curtains"],
    [1, "Welcome in"],
  ];
  const DOT = "#8a8a8a";
  /* the progress bar takes the glow colours: the hero phrase's corner colours by day, indigo to periwinkle at night */
  const BAR = NIGHT ? ["#5f78e0", "#a9b9f2"] : ["#7BA6D6", "#5E9FAA"];
  fillEl.style.background = "linear-gradient(90deg," + BAR[0] + "," + BAR[1] + ")";
  /* the dots room, on the real flat's floor plan (7.4 x 5, walls 2.5 high at the back and left) */
  const FX = 3.7,
    FZ = 2.5,
    WH = 2.5,
    NX = 10,
    NZ = 6,
    NY = 4;
  const D: any[] = [];
  for (let i = 0; i <= NX; i++)
    for (let j = 0; j <= NZ; j++)
      D.push({ x: -FX + (2 * FX * i) / NX, z: -FZ + (2 * FZ * j) / NZ, y: 0, w: 0, at: ((i / NX + j / NZ) / 2) * 0.55 });
  for (let i = 0; i <= NX; i++)
    for (let k = 1; k <= NY; k++)
      D.push({ x: -FX + (2 * FX * i) / NX, z: -FZ, y: (WH * k) / NY, w: 1, at: 0.55 + (i / NX) * 0.25 + k * 0.04 });
  for (let j = 1; j <= NZ; j++)
    for (let k = 1; k <= NY; k++)
      D.push({ x: -FX, z: -FZ + (2 * FZ * j) / NZ, y: (WH * k) / NY, w: 1, at: 0.55 + (j / NZ) * 0.25 + k * 0.04 });
  D.forEach((d) => {
    d.amp = d.w ? 0.45 * (1 - d.y / WH) + 0.15 : 1;
    d.r = Math.hypot(d.x / FX, d.z / FZ) / 2;
  });
  const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
    eo = (t: number) => 1 - Math.pow(1 - t, 3),
    sm = (x: number) => x * x * (3 - 2 * x);
  let dpr = 1,
    W = 0,
    Hh = 0;
  const fit = () => {
    const r = wrap.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = r.width;
    Hh = r.height;
    cv.width = Math.max(1, Math.round(W * dpr));
    cv.height = Math.max(1, Math.round(Hh * dpr));
  };
  fit();
  const U = 140 / (2 * FX + 2 * FZ);
  const iso = (x: number, y: number, z: number) => U * ((x + z) * 0.51 - y * 1.215);
  const ys0 = D.map((d) => iso(d.x, d.y, d.z)),
    RY0 = Math.min(...ys0),
    RY1 = Math.max(...ys0);
  const GAP = 32;
  let OY = 0;
  /* room and text centred as one group in the space between the header and the intro text */
  const layout = () => {
    const hh = hud.offsetHeight,
      [ra, rb] = o.region(wrap),
      total = RY1 - RY0 + GAP + hh,
      top = ra + (rb - ra - total) / 2;
    OY = top - RY0;
    hud.style.top = Math.round(top + (RY1 - RY0) + GAP) + "px";
  };
  const small = (x: number, y: number, z: number) => [W / 2 + U * (x - z), OY + iso(x, y, z)];
  let phase = "load",
    alive = true;
  const onResize = () => {
    fit();
    if (phase === "load") layout();
  };
  window.addEventListener("resize", onResize);
  /* where each dot sits in the real room, read from the scene's own camera */
  const project = () => {
    try {
      const S = w.__scene,
        T = w.THREE,
        r = S.renderer.domElement.getBoundingClientRect(),
        c = cv.getBoundingClientRect();
      D.forEach((d) => {
        const v = new T.Vector3(d.x, d.y, d.z).project(S.cam);
        d.T = [((v.x + 1) / 2) * r.width + r.left - c.left, ((1 - v.y) / 2) * r.height + r.top - c.top];
      });
      return true;
    } catch {
      return false;
    }
  };
  const view: any = { k: 0, alpha: 1, fade: null, grow: 0, cover: 1 };
  const B: number[][] = [];
  let inA = 0;
  const drawRoom = (t: number, build: number) => {
    for (const d of D) {
      const kb = clamp((build - d.at) / 0.12);
      let a = sm(kb) * view.alpha * inA;
      if (a <= 0.002) continue;
      const e = eo(kb),
        y = d.w ? d.y * e : 0;
      let [x, yy] = small(d.x, y, d.z);
      if (!d.w) yy += (1 - e) * 10;
      if (!RM) yy -= Math.sin(t * 4.2 - d.r * 14) * 0.9 * Math.exp(-d.r * 1.6) * d.amp * (1 - view.k);
      if (view.k > 0 && d.T) {
        x += (d.T[0] - x) * view.k;
        yy += (d.T[1] - yy) * view.k;
      }
      if (view.fade) a *= view.fade(x, yy);
      if (a <= 0.002) continue;
      const b = Math.round(a * 20);
      (B[b] || (B[b] = [])).push(x, yy);
    }
    const rad = 1.1 + view.grow;
    for (let b = 1; b <= 20; b++) {
      const L = B[b];
      if (!L || !L.length) continue;
      ctx.globalAlpha = b / 20;
      ctx.beginPath();
      for (let i = 0; i < L.length; i += 2) {
        ctx.moveTo(L[i] + rad, L[i + 1]);
        ctx.arc(L[i], L[i + 1], rad, 0, 6.2832);
      }
      ctx.fill();
      L.length = 0;
    }
  };
  /* the room's own furniture drop would play hidden under the cover: skip it to the end */
  const sceneDone = () => {
    try {
      const S = w.__scene,
        root = wrap.parentElement;
      if (!S || !S.renderer || !root || !root.contains(S.renderer.domElement)) return false;
      if (S.intro && !S.intro.done) S.intro.t = S.intro.end + 1;
      return !S.intro || !!S.intro.done;
    } catch {
      return false;
    }
  };
  let loaded = false,
    smooth = 0,
    readyAt = 0,
    p = 0,
    shown = -1,
    stable = 0,
    lastR = "",
    showing = false,
    showAt = 0;
  const t0 = performance.now();
  let last = t0;
  const tween = (ms: number, f: (q: number) => void, ease = (x: number) => x) =>
    new Promise<void>((res) => {
      const st = performance.now();
      const k = (n: number) => {
        if (!alive) return res();
        const q = Math.min(1, (n - st) / ms);
        f(ease(q));
        if (q < 1) requestAnimationFrame(k);
        else res();
      };
      requestAnimationFrame(k);
    });
  const finish = () => {
    if (phase === "done") return;
    phase = "done";
    alive = false;
    window.removeEventListener("resize", onResize);
    o.onDone();
  };
  const exit = async () => {
    hud.classList.add("out");
    const ok = project();
    if (RM || !ok) {
      await tween(500, (q) => {
        view.alpha = 1 - q;
        view.cover = 1 - q;
        reveal("linear-gradient(rgba(0,0,0," + q + "),rgba(0,0,0," + q + "))");
      });
      return finish();
    }
    /* the dots glide onto the real room and settle; the rise starts while they are still settling */
    const glide = tween(
      720,
      (q) => {
        view.k = q;
        view.grow = q * 0.9;
      },
      (x) => 1 - Math.pow(1 - x, 5),
    );
    await new Promise((r) => setTimeout(r, 430));
    /* the room rises up through the dots, from the front corner to the top of the walls, with a long soft edge */
    const ys = D.map((d) => d.T[1]),
      top = Math.min(...ys) - 40,
      bot = Math.max(...ys) + 60;
    const soft = Math.max(220, Hh * 0.36),
      span = bot - top + soft;
    const bez = (x1: number, y1: number, x2: number, y2: number) => (x: number) => {
      let t = x;
      for (let i = 0; i < 6; i++) {
        const cx = 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3 - x,
          dx = 3 * x1 * (1 - t) ** 2 + 6 * (x2 - x1) * t * (1 - t) + 3 * (1 - x2) * t * t;
        if (Math.abs(dx) < 1e-6) break;
        t = clamp(t - cx / dx);
      }
      return 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
    };
    const rise = bez(0.62, 0, 0.28, 1),
      fadeE = bez(0.4, 0, 0.2, 1);
    let line = bot;
    view.fade = (x: number, y: number) => clamp((line + soft * 0.5 - y) / 64 + 1);
    await tween(1150, (u) => {
      const ms = u * 1150;
      line = bot - span * rise(u);
      const f2 = clamp((ms - 620) / 530);
      view.cover = 1 - fadeE(f2);
      view.alpha = view.cover;
      reveal(
        "linear-gradient(to bottom, rgba(0,0,0," + (1 - view.cover) + ") " + line + "px, black " + (line + soft) + "px)",
      );
    });
    await glide;
    finish();
  };
  const tick = (n: number) => {
    if (!alive) return;
    const raw = Math.max(0, n - last),
      dt = Math.min(0.05, raw / 1000);
    last = n;
    const t = (n - t0) / 1000;
    /* nothing shows until the layout has settled, so the loader appears once, in its final place */
    if (!showing) {
      const [a, b] = o.region(wrap),
        key = Math.round(a) + "/" + Math.round(b) + "/" + Math.round(W);
      stable = key === lastR ? stable + 1 : 0;
      lastR = key;
      if (stable >= 6) {
        showing = true;
        showAt = n;
        layout();
        hud.classList.add("on");
      }
    }
    if (showing) inA = clamp((n - showAt) / 260);
    if (!loaded && o.ready()) {
      if (!readyAt) readyAt = n;
      smooth = sceneDone() && raw < 22 ? smooth + 1 : 0;
      if (smooth >= 12 || n - readyAt > 4000) loaded = true;
    }
    if (phase === "load") {
      const go = loaded && showing && t > 1.0,
        target = go ? 1 : 0.92;
      p += (target - p) * (go ? 5 : 0.9 * clamp(1.2 - p)) * dt;
      p = clamp(p);
      if (go && p > 0.995) p = 1;
      const pc = Math.floor(p * 100);
      if (pc !== shown) {
        shown = pc;
        pctEl.textContent = pc + "%";
        fillEl.style.transform = "scaleX(" + p + ")";
        lblEl.textContent = (LBL.filter((l) => p >= l[0]).pop() || LBL[0])[1];
      }
      if (p >= 1) {
        phase = "hold";
        project();
        setTimeout(() => {
          if (alive) exit();
        }, 120);
      }
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, Hh);
    ctx.fillStyle = DOT;
    if (showing) drawRoom(t, Math.min(1.05, p * 1.05 + 0.02));
    ctx.globalAlpha = 1;
    if (phase !== "done") requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  return () => {
    alive = false;
    host?.style.removeProperty("--fc-reveal");
    window.removeEventListener("resize", onResize);
  };
}
