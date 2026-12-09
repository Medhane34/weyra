import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /* 95 is used by the navbar logo, which is small and drawn at high detail. */
    qualities: [75, 95],
  },
};

export default nextConfig;
