import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/youluno-express",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: true,
};

export default nextConfig;
