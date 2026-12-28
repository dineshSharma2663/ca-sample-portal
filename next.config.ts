import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Default demo photography is served from Unsplash (free licence). Replace with
    // the firm's own photos in /public and this list can be emptied.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }],
    formats: ["image/avif", "image/webp"],
    // Cap generated widths at 2560px: full-bleed photos stay sharp on retina
    // laptops without sending 3840px files (typically 300 KB+ each).
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
