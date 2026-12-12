import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/issues/:id", destination: "/issues/:id/cover", permanent: false },
      // Links from the first version of the site.
      { source: "/issue", destination: "/issues/1/contents", permanent: true },
      { source: "/read/:slug", destination: "/issues/1/:slug", permanent: true },
      { source: "/cover", destination: "/issues/1/about-the-cover", permanent: true },
      { source: "/contributors", destination: "/issues/1/contributors", permanent: true },
    ];
  },
};

export default nextConfig;
