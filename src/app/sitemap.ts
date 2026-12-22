import type { MetadataRoute } from "next";

const PAGES = ["", "/work", "/about", "/experiments", "/contovista", "/lisk", "/aiaibot", "/unexpected-italy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: `https://domenicoloia.com${p}` }));
}
