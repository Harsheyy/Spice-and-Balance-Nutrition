import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/pricing-1", destination: "/pricing", permanent: true },
      // One canonical host: send www to the bare domain so search engines don't see duplicates.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.spiceandbalancenutrition.com" }],
        destination: "https://spiceandbalancenutrition.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
