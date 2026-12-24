import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "adamraga-potfoliov3.vercel.app" }],
        destination: "https://adamxraga.cv/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.adamxraga.cv" }],
        destination: "https://adamxraga.cv/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
