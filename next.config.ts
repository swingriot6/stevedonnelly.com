import type { NextConfig } from "next";

// While true, stevedonnelly.com shows only the coming soon page. The full site
// stays visible on the vercel.app addresses. Set to false to launch.
const comingSoonOnDomain = true;

const onDomain = [{ type: "host" as const, value: "(?:www\\.)?stevedonnelly\\.com" }];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    if (!comingSoonOnDomain) return [];
    // Everything except the home page and its assets goes home, including old
    // DreamHost URLs and any page added before launch.
    return [
      {
        source: "/:path((?!_next/|_vercel/|images/|icon\\.svg|\\.well-known/).+)",
        has: onDomain,
        destination: "/",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    if (!comingSoonOnDomain) return [];
    return {
      beforeFiles: [{ source: "/", has: onDomain, destination: "/coming-soon" }],
    };
  },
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
