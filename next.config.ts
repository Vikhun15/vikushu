import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  async rewrites() {
    return [
      {
        source: "/bszjegyzet-v2",
        destination: "http://localhost:5000",
      },
      {
        source: "/bszjegyzet-v2/:path*",
        destination: "http://localhost:5000/:path*",
      },
      {
        source: "/bop3/",
        destination: "/bop3/index.html",
      },
      {
        source: "/bop3/:path*/",
        destination: "/bop3/:path*/index.html",
      },
    ];
  },
};

export default nextConfig;