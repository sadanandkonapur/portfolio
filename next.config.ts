import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
