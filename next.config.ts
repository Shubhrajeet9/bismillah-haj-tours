import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "www.transparenttextures.com" },
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },

  experimental: {
    allowedDevOrigins: ["https://refer-designers-comics-dod.trycloudflare.com"],
  } as any,
};

export default nextConfig;

