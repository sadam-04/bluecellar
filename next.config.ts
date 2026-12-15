import type { NextConfig } from "next";
import { basePath } from "./app/_lib/site";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  output: 'export',
  images: { unoptimized: true },
  allowedDevOrigins: ['10.1.2.94'],
  // cacheComponents: true,
  // partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  basePath,
};

export default nextConfig;
