"use client";

// The header's "Let’s connect" button and its popup (badge, three options, form, sent state).
// Same copy and settings as the live Framer header instance.
import { useEffect, useRef } from "react";
import { CSS, CRIT, PHONE_CSS, mountLC } from "./lcx";

const T = {
  label: "Let’s connect",
  title: "Let’s connect",
  sub: "Pick what fits and I’ll take it from there.",
  email: "domenico.loia@icloud.com",
  job: {
    title: "A job",
    short: "Hiring a product designer? Tell me about the role.",
    lead: "Curious what we could build together? Tell me about the role.",
  },
  coffee: {
    title: "A coffee",
    short: "In Zürich or over a video call.",
    lead: "In Zürich or over a video call.",
  },
  chat: {
    title: "Let’s talk about design",
    short: "Write me a message and we will go from there.",
    lead: "Write me a message and we will go from there.",
  },
};
const PHOTO = "/images/domenico.jpg";
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

export default function LetsConnect() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let st = document.getElementById("lcx-css");
    if (!st) {
      st = document.createElement("style");
      st.id = "lcx-css";
      document.head.appendChild(st);
    }
    if (st.textContent !== CSS) st.textContent = CSS;
    // the popup lives at body level, so the header's stacking and overflow never clip it
    const layer = document.createElement("div");
    layer.className = "lcx lcx-layer";
    layer.style.setProperty("--photo", `url("${PHOTO}")`);
    layer.innerHTML = `<div class="pop" role="dialog" aria-label="${T.title}"></div>`;
    document.body.appendChild(layer);
    let stop: (() => void) | null = null;
    try {
      stop = mountLC(host, layer, {
        T: { title: T.title, sub: T.sub, email: T.email, job: T.job, coffee: T.coffee, chat: T.chat },
        endpoint: "",
        key: KEY.trim(),
        PLAY: { dots: true, tilt: true, burst: true },
      });
    } catch (e) {
      console.error(e);
    }
    return () => {
      try {
        stop?.();
      } catch {}
      layer.remove();
    };
  }, []);

  return (
    <div
      ref={ref}
      className="lcx"
      style={{ display: "inline-flex", ["--photo" as string]: `url("${PHOTO}")` }}
    >
      <style dangerouslySetInnerHTML={{ __html: CRIT + PHONE_CSS }} />
      <span className="ctaw">
        <button className="cta rsp" type="button" aria-haspopup="dialog" aria-expanded="false">
          <span className="ci" aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 1.5 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            >
              <path d="M2.5 6.5h15v9.25a.75.75 0 0 1-.75.75H3.25a.75.75 0 0 1-.75-.75V6.5Z" />
              <path d="m17.5 6.5-7.5 6-7.5-6" />
            </svg>
          </span>
          <span className="cl">{T.label}</span>
        </button>
      </span>
    </div>
  );
}
