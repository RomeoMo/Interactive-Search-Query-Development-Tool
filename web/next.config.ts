import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // rewrites to FASTAPI
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${
          process.env.FASTAPI_URL ||
          "http://127.0.0.1:8000"
        }/:path*`,
      },
    ];
  },
  /* config options here */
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
