import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Explicitly anchor the workspace root to this project — prevents Turbopack
    // from walking up to a stray package-lock.json in the home directory.
    root: process.cwd(),
  },
};

export default nextConfig;
