import type { NextConfig } from "next";

// Static export: `next build` writes a plain site to `out/` that any host can serve.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
