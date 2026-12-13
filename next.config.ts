import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The container copies only this self-contained server.
  output: process.env.BUILD_STANDALONE ? "standalone" : undefined,
  // No cacheComponents: OpenNext cannot serve partial pages on Workers yet.
  reactCompiler: true,
  experimental: {
    authInterrupts: true,
  },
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
