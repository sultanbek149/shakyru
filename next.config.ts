import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Unsplash already serves CDN-optimized images via auto=format & w=,
    // so we skip the Next optimizer (avoids dev-time proxy 500s on bursts).
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
