import { getImageProps } from "next/image";
import MANIFEST from "./img-manifest.json";

/* Photos and screenshots are served as WebP copies made ahead of time (scripts/build-images.mjs), at the widths
   screens ask for, as plain static files: nothing is resized on the server at first visit, so they load fast for
   everyone. Anything not in the list falls back to Next's image optimizer. GIFs and SVGs pass through untouched. */
export const IMG_QUALITY = 85;

type Entry = { w: number; h: number; files: [number, string][] };
const M = MANIFEST as unknown as Record<string, Entry>;

export function optimized(src: string, sizes: string) {
  if (!src || /\.(gif|svg)$/i.test(src)) return { src, sizes };
  const e = M[src];
  if (e) {
    const mid = e.files.find(([w]) => w >= 1080) ?? e.files[e.files.length - 1];
    return { src: mid[1], srcSet: e.files.map(([w, u]) => `${u} ${w}w`).join(", "), sizes };
  }
  const { props } = getImageProps({ src, alt: "", fill: true, sizes, quality: IMG_QUALITY });
  return { src: props.src as string, srcSet: props.srcSet as string | undefined, sizes };
}

/* one URL for a video poster, about `width` CSS px wide on a 2x screen */
export function posterUrl(src: string | undefined, width = 1024) {
  if (!src || /\.(gif|svg)$/i.test(src)) return src;
  const e = M[src];
  if (e) return (e.files.find(([w]) => w >= width) ?? e.files[e.files.length - 1])[1];
  const { props } = getImageProps({ src, alt: "", width, height: width, quality: IMG_QUALITY });
  return props.src as string;
}

/** the biggest file named in a srcSet ("a-1024.png 1024w, a-2048.png 2048w"), else src */
export function largest(src: string, srcSet?: string) {
  if (!srcSet) return src;
  let best = src,
    bw = 0;
  for (const part of srcSet.split(",")) {
    const [u, w] = part.trim().split(/\s+/);
    const n = parseInt(w || "0", 10);
    if (u && n > bw) {
      bw = n;
      best = u;
    }
  }
  return best;
}
