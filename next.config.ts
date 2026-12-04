import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: { root: import.meta.dirname },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/ai-van-phong.html", destination: "/ai-van-phong", permanent: true },
      { source: "/vibe-code.html", destination: "/vibe-code", permanent: true },
      { source: "/video-ai.html", destination: "/video-ai", permanent: true },
    ];
  },
};

export default nextConfig;
