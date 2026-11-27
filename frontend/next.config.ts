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
    return [
      // Legacy industry URLs -> current /industries/* routes (from public/.htaccess)
      {
        source: "/real-estate-marketing-agency",
        destination: "/industries/real-estate",
        permanent: true,
      },
      {
        source: "/it-saas-marketing-agency",
        destination: "/industries/it-saas",
        permanent: true,
      },
      {
        source: "/healthcare-marketing-agency",
        destination: "/industries/healthcare",
        permanent: true,
      },
      {
        source: "/automotive-marketing-agency",
        destination: "/industries/automotive",
        permanent: true,
      },
      {
        source: "/manufacturing-b2b-marketing-agency",
        destination: "/industries/manufacturing-b2b",
        permanent: true,
      },
      {
        source: "/b2b-marketing-agency",
        destination: "/industries/manufacturing-b2b",
        permanent: true,
      },
      // Legacy URLs with no current equivalent -> industries hub
      {
        source: "/education-marketing-agency",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/sports-marketing-agency",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/pickleball-marketing-agency",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/fintech-marketing-agency",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/education-digital-marketing-services",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/pickleball-agency",
        destination: "/industries",
        permanent: true,
      },
      // Core legacy redirects (from public/.htaccess & AppRoutes.tsx)
      {
        source: "/how-we-work",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/about-us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/work",
        destination: "/",
        permanent: true,
      },
      {
        source: "/works",
        destination: "/",
        permanent: true,
      },
      {
        source: "/portfolio",
        destination: "/",
        permanent: true,
      },
      {
        source: "/portfolio/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/terms-and-conditions",
        destination: "/terms-and-condition",
        permanent: true,
      },
      {
        source: "/terms-conditions",
        destination: "/terms-and-condition",
        permanent: true,
      },
      // Obsolete service redirects (from AppRoutes.tsx)
      {
        source: "/services/whatsapp-marketing",
        destination: "/services/performance-marketing",
        permanent: true,
      },
      {
        source: "/services/ai-era-seo",
        destination: "/services/organic-marketing",
        permanent: true,
      },
      {
        source: "/services/content-and-creative",
        destination: "/services/ai-and-video-production",
        permanent: true,
      },
      {
        source: "/services/linkedin-b2b-marketing",
        destination: "/services/social-media-management",
        permanent: true,
      },
      {
        source: "/services/cro-and-funnel-design",
        destination: "/services/website-and-app-development",
        permanent: true,
      },
      {
        source: "/services/revenue-attribution-dashboard",
        destination: "/services/performance-marketing",
        permanent: true,
      },
      {
        source: "/services/brand-and-identity",
        destination: "/services/social-media-management",
        permanent: true,
      },
      {
        source: "/services/website-design-and-development",
        destination: "/services/website-and-app-development",
        permanent: true,
      },
      // Legacy career double-hyphen redirects (from AppRoutes.tsx)
      {
        source: "/careers/head-of-creative--strategy",
        destination: "/careers/head-of-creative-strategy",
        permanent: true,
      },
      {
        source: "/careers/visualizer--senior-graphic-designer",
        destination: "/careers/visualizer-senior-graphic-designer",
        permanent: true,
      },
      {
        source: "/careers/django--devops-engineer",
        destination: "/careers/django-devops-engineer",
        permanent: true,
      },
      // Merged blog category redirect
      {
        source: "/blog/category/ai",
        destination: "/blog/category/ai-marketing",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
