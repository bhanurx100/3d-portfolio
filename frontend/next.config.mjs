import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: fileURLToPath(new URL(".", import.meta.url)) },
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 90] },
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/products/stockpilot", destination: "/", permanent: true },
      { source: "/products/splitfin", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
