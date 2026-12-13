import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: {
    serverActions: {
      // Image uploads from /admin go through Server Actions (5 MB max per image).
      bodySizeLimit: "6mb",
    },
  },
};

export default nextConfig;
