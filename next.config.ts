import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.matteodiliberto.it" }],
        destination: "https://matteodiliberto.it/:path*",
        permanent: true,
      },
      {
        source: "/cybersecurity",
        destination: "/",
        permanent: true,
      },
      {
        source: "/laboratorio",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
