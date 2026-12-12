import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // The hero and app screenshots are served as plain files from /public.
    unoptimized: true,
  },
};

export default nextConfig;
