import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A lockfile elsewhere on the machine must not change the project root.
  turbopack: { root: __dirname },
};

export default nextConfig;
