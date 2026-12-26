"use client";

// Experiments playground: the grid of experiments and, on click, the full-screen experiment view with its
// sidebar (Why / Try it yourself / Built with), previous/next arrows and live demos.
// Port of the Framer code component Motion/ExperimentsPlayground. The logic is unchanged; the Framer
// property controls became the CONTENT below (his edited copy as set on the live page), and the styles,
// script and markup live in xp-data.ts with all files served from public/experiments.
import * as React from "react";
import { CSS, JS, PG, GRID, DEF } from "./xp-data";

type Content = { title?: string; line?: string; tags?: string; why?: string; tries?: { action?: string; text?: string }[]; poster?: string };

const KEYS = ["ticket", "suggest", "nav", "photos", "stats"] as const;

const CONTENT: Record<(typeof KEYS)[number], Content> = {
  ticket: {
    title: "Event Ticket",
    line: "Your event information all in one place, a few taps away.",
    why: "Every time I go to an event, I end up digging through emails and websites to find the time, the address, the QR code.\n\nSo I designed a ticket that holds all of it. A few taps and you’re there.",
    tries: [
      { action: "Hover", text: "to tilt the ticket" },
      { action: "Tap the hosts", text: "to see who will welcome you" },
      { action: "Directions", text: "shows the route by tram or car" },
      { action: "Show pass", text: "flips it to the QR code, or swipe the ticket on a phone" },
    ],
    tags: "Paper Design, Claude Code",
  },
  suggest: {
    title: "Event Suggestion",
    line: "From group chat agreement to calendar event.",
    why: "Agreed on an event in a group chat?\n\nSmart event suggestions notice when everyone says yes and offer the event already filled in to let you add it to your calendar in one tap. No need to create it by hand.",
    tries: [
      { action: "Add to calendar", text: "on the suggestion opens the event, filled in from the chat" },
      { action: "Tap any detail", text: "to change the title, date, time, reminder or video chat" },
      { action: "Save event", text: "sends it directly to your calendar." },
    ],
    tags: "Paper Design, Claude Code",
  },
  nav: {
    title: "Navigation Shortcuts",
    line: "Spatial tooltip with keyboard shortcuts.",
    why: "Tooltips that blink on and off make a row of icons feel jumpy. I wanted one label that travels between items and teaches the shortcut at the same time, so returning visitors can skip the mouse.",
    tries: [
      { action: "Hover", text: "across the icons and watch the label follow" },
      { action: "<kbd>H</kbd><kbd>W</kbd><kbd>A</kbd><kbd>E</kbd><kbd>R</kbd>", text: "jump straight to a section" },
      { action: "Click", text: "an icon to make it the current page" },
    ],
    tags: "Framer, Claude Code",
  },
  photos: {
    title: "Personal Photos",
    line: "Camera snaps interactions.",
    why: "I wanted the photos on my site to feel taken, not uploaded. Each snap develops in like a print and opens out of its own card, so browsing them stays personal.",
    tries: [
      { action: "Hover", text: "a snap to lift it off the table" },
      { action: "Click", text: "a snap to open it" },
      { action: "<kbd>←</kbd><kbd>→</kbd>", text: "flip through the roll" },
      { action: "Click outside", text: "sends the photo home to its card" },
    ],
    tags: "Framer, Claude Code",
  },
  stats: {
    title: "Transaction Statistics",
    line: "Spending patterns and analytics.",
    why: "A single payment rarely tells you much. I wanted the details screen to answer the real question, is this normal for me, and take you one tap deeper into the category when you want more.",
    tries: [
      { action: "Tap", text: "SBB CFF FFS in the transaction list" },
      { action: "See full analytics", text: "opens the category view" },
      { action: "Tap a month", text: "to compare it with your average" },
      { action: "Back", text: "walks you out the way you came" },
    ],
    tags: "Paper Design, Claude Code",
  },
};

const esc = (t: string) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const contentOf = (): Content[] => KEYS.map((k) => CONTENT[k]);

// the grid as the page first renders it, with his edited titles, descriptions and tags
function gridFor(content: Content[]) {
  let g = GRID;
  content.forEach((c, i) => {
    const d = DEF[i];
    const t = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : null);
    if (t(c.title)) g = g.replace(`<h2>${esc(d.title)}</h2>`, `<h2>${esc(c.title!.trim())}</h2>`);
    if (t(c.line)) g = g.replace(`<p>${esc(d.line)}</p>`, `<p>${esc(c.line!.trim())}</p>`);
    if (t(c.tags)) {
      const old = d.tags
        .split(", ")
        .map((x: string) => `<span>${esc(x)}</span>`)
        .join("");
      const neu = c
        .tags!.split(",")
        .map((x) => x.trim())
        .filter(Boolean)
        .map((x) => `<span>${esc(x)}</span>`)
        .join("");
      const at = g.indexOf(`<h2>`, g.indexOf(`data-i="${i}"`));
      const j = g.indexOf(old, at);
      if (j > -1) g = g.slice(0, j) + neu + g.slice(j + old.length);
    }
  });
  return g;
}

let live = 0;

export default function ExperimentsPlayground({ columns = "two" }: { columns?: "two" | "one" }) {
  const content = contentOf();
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const root = ref.current;
    if (!root || typeof document === "undefined") return;
    if (!document.getElementById("xpx-fonts")) {
      const l = document.createElement("link");
      l.id = "xpx-fonts";
      l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Caveat:wght@500;600&display=swap";
      document.head.appendChild(l);
    }
    // light or dark: the site's theme switch sets html[data-theme]
    const isDark = () => {
      const t = document.documentElement.dataset.theme;
      if (t === "dark" || t === "light") return t === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    };
    let lastTheme = "";
    const sync = () => {
      const v = isDark() ? "dark" : "light";
      const els = Array.from(document.querySelectorAll(".xpx")) as HTMLElement[];
      if (v !== lastTheme && lastTheme) {
        // switch colours in one frame, no staggered fades
        els.forEach((e) => e.classList.add("xpx-swap"));
        requestAnimationFrame(() => requestAnimationFrame(() => els.forEach((e) => e.classList.remove("xpx-swap"))));
      }
      lastTheme = v;
      els.forEach((e) => {
        if (e.dataset.xt !== v) e.dataset.xt = v;
      });
    };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class", "style"] });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", sync);
    const unTheme = () => {
      mo.disconnect();
      mq.removeEventListener("change", sync);
    };
    // one live copy per page: the view uses fixed ids
    if (live) {
      root.setAttribute("data-boot", "");
      return unTheme;
    }
    live++;
    const grid = root.querySelector(".grid") as HTMLElement | null;
    if (grid) grid.id = "grid";
    const layer = document.createElement("div");
    layer.className = "xpx";
    layer.innerHTML = PG;
    document.body.appendChild(layer);
    sync();
    let cleanup: unknown = null;
    try {
      // the playground script, as built for Framer: it takes the grid and the copy and returns its cleanup
      cleanup = new Function("gridRoot", "content", JS)(root, content);
    } catch (e) {
      console.error("Experiments playground", e);
    }
    root.setAttribute("data-boot", "");
    return () => {
      unTheme();
      try {
        if (typeof cleanup === "function") cleanup();
      } catch {}
      layer.remove();
      if (grid) grid.removeAttribute("id");
      live--;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div ref={ref} className="xpx xpx-grid" style={{ width: "100%" }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {/* refresh on #ticket etc.: cover the grid until the script reopens that experiment */}
      {KEYS.map((k) => (
        <i key={k} id={k} className="xpa" aria-hidden="true" />
      ))}
      <style
        dangerouslySetInnerHTML={{
          __html:
            // the phone demo uses the system font: the site's Inter settings would squeeze it
            ".xpx .phone{font-variation-settings:normal;text-rendering:auto}" +
            ".xpx .xpa{position:fixed;top:0;left:0;width:0;height:0;overflow:hidden}.xpx-grid:not([data-boot]):has(> .xpa:target)::after{content:'';position:fixed;inset:0;z-index:49;background:var(--bg,#0f0f0f)}",
        }}
      />
      {/* the browser re-serialises this markup slightly differently from the string, which React would flag */}
      <div className={columns === "one" ? "grid one" : "grid"} dangerouslySetInnerHTML={{ __html: gridFor(content) }} suppressHydrationWarning />
    </div>
  );
}
