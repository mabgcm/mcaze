import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      {
        source: "/services/deck-fence",
        destination: "/services/deck-construction",
        permanent: true,
      },
      {
        source: "/portfolio/richmond-hill-basement-suite",
        destination: "/services/basement-renovation",
        permanent: true,
      },
      {
        source: "/portfolio/markham-bathroom-update",
        destination: "/services/bathroom-renovation",
        permanent: true,
      },
      {
        source: "/portfolio/vaughan-main-floor-renovation",
        destination: "/services/full-home-renovation",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.mcaze.ca" }],
        destination: "https://mcaze.ca/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "mcaze.com" }],
        destination: "https://mcaze.ca/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.mcaze.com" }],
        destination: "https://mcaze.ca/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
