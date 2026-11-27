import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    disableStaticImages: true,
  },
  webpack(config, { isServer }) {
    config.module.rules.push({
      test: /\.(png|jpe?g|gif|webp|avif|svg|ico|bmp|mp4)$/i,
      type: "asset/resource",
      generator: {
        filename: "static/media/[name].[hash][ext]",
        publicPath: "/_next/",
        emit: !isServer,
      },
    });
    return config;
  },
  async redirects() {
    return [];
  },
};

export default nextConfig;
