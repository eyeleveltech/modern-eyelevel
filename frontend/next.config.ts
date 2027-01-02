import type { NextConfig } from "next";

// The free tools run as their own program (section 4A in DEPLOY.md).
const TOOLS_URL = (process.env.TOOLS_URL || "http://127.0.0.1:4310").replace(/\/$/, "");

const nextConfig: NextConfig = {
  // Set in the Dockerfile: puts everything the server needs in one small folder.
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  // Tool pages need their closing slash. The first redirect below removes it everywhere else.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      // The Tiruppur event page is a plain HTML page in public/tiruppur.
      { source: "/tacfair_booking", destination: "/tiruppur/index.html" },
      { source: "/tools/", destination: `${TOOLS_URL}/tools/` },
      { source: "/tools/:path*/", destination: `${TOOLS_URL}/tools/:path*/` },
      { source: "/tools/:path*", destination: `${TOOLS_URL}/tools/:path*` },
    ];
  },
  serverExternalPackages: ["@anthropic-ai/sdk"],
  outputFileTracingIncludes: { "/api/chat": ["./content/growth-monster/**"] },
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
    // Each entry: [source, destination]. All are permanent (301/308).
    // Destinations point straight at the final page so there are no chains.
    const map: Array<[string, string]> = [
      ["/:path((?!tools(?:/|$)).+)/", "/:path"],

      // Industry pages were removed (the site does not sell by industry).
      ["/industries", "/services"],
      ["/industries/:path*", "/services"],
      ["/real-estate-marketing-agency", "/services"],
      ["/it-saas-marketing-agency", "/services"],
      ["/healthcare-marketing-agency", "/services"],
      ["/automotive-marketing-agency", "/services"],
      ["/manufacturing-b2b-marketing-agency", "/services"],
      ["/b2b-marketing-agency", "/services"],
      ["/education-marketing-agency", "/services"],
      ["/sports-marketing-agency", "/services"],
      ["/pickleball-marketing-agency", "/services"],
      ["/fintech-marketing-agency", "/services"],
      ["/education-digital-marketing-services", "/services"],
      ["/pickleball-agency", "/services"],

      // Old service category pages -> new service pages.
      ["/services/ai-and-video-production", "/services/ai-video-production"],
      ["/services/ai-and-video-production/:path*", "/services/ai-video-production"],
      ["/services/organic-marketing", "/services/seo-aeo-geo"],
      ["/services/organic-marketing/:path*", "/services/seo-aeo-geo"],
      ["/services/website-and-app-development/mobile-app-development", "/services/app-development"],
      ["/services/website-and-app-development", "/services/web-development"],
      ["/services/website-and-app-development/:path*", "/services/web-development"],

      // Old sub-service pages -> their service page.
      ["/services/performance-marketing/website-landing-page-development", "/services/web-development"],
      ["/services/performance-marketing/:sub", "/services/performance-marketing"],
      ["/services/social-media-management/:sub", "/services/social-media-management"],
      ["/services/event-management/:sub", "/services/event-management"],
      ["/services/events", "/services/event-management"],
      ["/services/events/:path*", "/services/event-management"],

      // Obsolete service URLs.
      ["/services/whatsapp-marketing", "/services/ai-agent-development"],
      ["/services/ai-era-seo", "/services/seo-aeo-geo"],
      ["/services/content-and-creative", "/services/ai-video-production"],
      ["/services/linkedin-b2b-marketing", "/services/performance-marketing"],
      ["/services/cro-and-funnel-design", "/services/web-development"],
      ["/services/revenue-attribution-dashboard", "/services/custom-software-development"],
      ["/services/brand-and-identity", "/services/social-media-management"],
      ["/services/website-design-and-development", "/services/web-development"],

      // Old service URLs still linked from published blog posts.
      ["/services/ai-marketing", "/services/ai-agent-development"],
      ["/services/influencer-marketing", "/services/social-media-management"],
      ["/services/sports-marketing", "/services/event-management"],

      // Core legacy pages.
      ["/how-we-work", "/about"],
      ["/about-us", "/about"],
      ["/contact-us", "/contact"],
      ["/work", "/case-studies"],
      ["/works", "/case-studies"],
      ["/portfolio", "/case-studies"],
      ["/portfolio/:path*", "/case-studies"],

      // Case studies taken down on 29 Dec 2026.
      ["/case-studies/pickabuuu", "/case-studies"],
      ["/case-studies/brigade-real-estate-shoot", "/case-studies"],

      // First address of the Tiruppur event page. Its files still load from /tiruppur/...
      ["/tiruppur", "/tacfair_booking"],

      // Terms moved to /terms.
      ["/terms-and-condition", "/terms"],
      ["/terms-and-conditions", "/terms"],
      ["/terms-conditions", "/terms"],

      // Legacy career links. Those roles are closed, so send people to the list.
      ["/careers/head-of-creative--strategy", "/careers"],
      ["/careers/visualizer--senior-graphic-designer", "/careers"],
      ["/careers/django--devops-engineer", "/careers"],

      // Merged blog category.
      ["/blog/category/ai", "/blog/category/ai-marketing"],
    ];

    return map.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
