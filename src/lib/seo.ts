import type { Metadata } from "next";

/* the same title, description and preview image the Framer site shares on every page */
const TITLE = "Domenico Loia - Portfolio";
const DESCRIPTION = "Work of Domenico Loia.";
const IMAGE = { url: "/og-image.png", width: 2880, height: 1322, type: "image/png" };

export function pageMeta(path: string, title?: string): Metadata {
  return {
    ...(title ? { title } : {}),
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title: TITLE, description: DESCRIPTION, images: [IMAGE] },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE] },
  };
}
