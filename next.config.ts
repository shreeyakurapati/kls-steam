import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // Links from the first version of the site.
      { source: "/issue", destination: "/issues/1", permanent: true },
      { source: "/read/:slug", destination: "/issues/1", permanent: true },
      { source: "/cover", destination: "/issues/1", permanent: true },
      { source: "/contributors", destination: "/issues/1", permanent: true },
      { source: "/issues/:id/:page", destination: "/issues/:id", permanent: true },
    ];
  },
};

export default nextConfig;
