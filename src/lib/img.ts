import { getImageProps } from "next/image";

/* Every photo and screenshot goes through Next's image optimizer (run by Vercel): each screen gets a file sized
   for its width and pixel density, as AVIF or WebP, instead of the full-size PNG/JPG. Quality 85 keeps UI text
   and photos crisp. GIFs and SVGs pass through untouched. Pass the largest original. */
export const IMG_QUALITY = 85;

export function optimized(src: string, sizes: string) {
  if (!src || /\.(gif|svg)$/i.test(src)) return { src, sizes };
  const { props } = getImageProps({ src, alt: "", fill: true, sizes, quality: IMG_QUALITY });
  return { src: props.src as string, srcSet: props.srcSet as string | undefined, sizes };
}

/* one URL for a video poster, about `width` CSS px wide on a 2x screen */
export function posterUrl(src: string | undefined, width = 1024) {
  if (!src || /\.(gif|svg)$/i.test(src)) return src;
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
