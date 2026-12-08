import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Plain static files in /out, hosted on Cloudflare Pages. No Node server needed.
  output: "export",
  images: {
    // There's no image server on a static host. The photos are already
    // compressed WebP, so they're served as they are.
    unoptimized: true,
  },
};

export default nextConfig;
