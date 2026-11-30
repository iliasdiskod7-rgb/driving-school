// Next.js config: next-intl plugin, standalone output for Docker, and a same-origin proxy
// /api/* → ASP.NET Core API, so auth cookies are first-party and the browser never talks to the API directly.
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    const api = process.env.API_INTERNAL_URL ?? "http://localhost:5080";
    return [{ source: "/api/:path*", destination: `${api}/api/:path*` }];
  },
  images: {
    remotePatterns: [
      // TODO: add the backend/CDN host that serves uploaded images
      { protocol: "http", hostname: "localhost" },
    ],
  },
};

export default withNextIntl(nextConfig);
