import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Раздел консалтинга переехал на /consulting (вместе со страницами форматов).
      { source: "/product-consulting", destination: "/consulting", permanent: true },
      { source: "/product-consulting/:path*", destination: "/consulting/:path*", permanent: true },
      // Старые ссылки с табов главной (?tab=...) — на канонические адреса разделов.
      {
        source: "/",
        has: [{ type: "query", key: "tab", value: "projects" }],
        destination: "/portfolio",
        permanent: false,
      },
      {
        source: "/",
        has: [{ type: "query", key: "tab", value: "consulting" }],
        destination: "/consulting",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
