import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    minimumCacheTTL: 31536000,
  },
  /* browser caching for files in public/: the pre-made images have a fingerprint in their name, so they can
     be kept for a year; the 3D scene, fonts and media keep their names, so they're reused for an hour and then
     refreshed in the background (visitors never wait on the check). */
  async headers() {
    const swr = "public, max-age=3600, stale-while-revalidate=604800";
    return [
      { source: "/opt/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/scene/:path*", headers: [{ key: "Cache-Control", value: swr }] },
      { source: "/scripts/:path*", headers: [{ key: "Cache-Control", value: swr }] },
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: swr }] },
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: swr }] },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: swr }] },
    ];
  },
};

export default nextConfig;
