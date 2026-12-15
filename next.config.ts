import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  async rewrites() {
    return [{ source: "/.md", destination: "/index.md" }];
  },
};

export default nextConfig;
