import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Hanya untuk foto dummy. Hapus kalau foto sudah lokal di /public/gallery
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },
};

export default nextConfig;
