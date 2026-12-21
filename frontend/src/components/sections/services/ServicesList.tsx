"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ServiceGallery from "@/components/sections/services/ServiceGallery";
import { serviceCatalog } from "@/data/serviceCatalog";

import influencerCelebrityImg from "@/assets/pages/services/influencer-celebrity.webp";
import celebrityEvent from "@/assets/pages/services/celebrity.webp";
import social from "@/assets/pages/services/social-media-management.webp";
import social_1 from "@/assets/pages/services/seo-social.webp";
import perf_mark_01 from "@/assets/pages/services/performance-marketing-1.webp";
import perf_mark_02 from "@/assets/pages/services/performance-marketing-2.webp";
import perf_mark_03 from "@/assets/pages/services/performance-marketing-3.webp";
import aiseo_1 from "@/assets/pages/services/aiseo_3.webp";
import aiseo_2 from "@/assets/pages/services/aiseo_2.webp";
import meeting from "@/assets/pages/services/meeting.webp";
import pickleball from "@/assets/pages/industries/pickleball.webp";
import production_1 from "@/assets/pages/services/content-production-1.webp";
import production_2 from "@/assets/pages/services/content-production-2.webp";
import production_3 from "@/assets/pages/services/content-production-3.webp";
import web_1 from "@/assets/pages/services/web-design-1.webp";
import web_2 from "@/assets/pages/services/web-design-2.webp";
import web_3 from "@/assets/pages/services/web-design-3.webp";
import web_4 from "@/assets/pages/services/web-design-4.webp";
import app_1 from "@/assets/content/works/misc/print_2.webp";
import game_1 from "@/assets/content/works/misc/brand_1.webp";
import martechGallery1 from "@/assets/pages/services/martech-gallery-1.webp";
import martechGallery2 from "@/assets/pages/services/martech-gallery-2.webp";
import revenueattribution_2 from "@/assets/pages/services/revenueattribution_2.webp";

const images: Record<string, string[]> = {
  "performance-marketing": [perf_mark_01, perf_mark_02, perf_mark_03],
  "chatgpt-ads": [aiseo_2],
  "social-media-management": [influencerCelebrityImg, celebrityEvent, social],
  "seo-aeo-geo": [aiseo_1, social_1],
  "event-management": [meeting, pickleball],
  "ai-video-production": [production_1, production_2, production_3],
  "web-development": [web_1, web_2, web_3, web_4],
  "app-development": [app_1],
  "game-development": [game_1],
  "ai-agent-development": [martechGallery1],
  "custom-software-development": [martechGallery2, revenueattribution_2],
};

// Names, groups and "What you get" text come from the shared service catalog.
const services = serviceCatalog.map((service, index) => ({
  id: index + 1,
  title: service.name,
  description: (
    <>
      <strong className="text-white">{service.group}</strong>
      <br /><br />
      <span className="text-primary font-semibold">What you get:</span> {service.whatYouGet}
    </>
  ),
  media: images[service.slug].map((src) => ({ src, type: "image" as const })),
  bgColor: index % 2 === 0 ? "#1a2f28" : "#0D1F1A",
  cta: { text: "Learn More", link: service.href, label: `Learn more about ${service.name}` },
}));

const ServicesList = () => {
  return (
    <>
      {services.map((service, index) => (
        <section
          key={service.id}
          id={`service-${service.id}`}
          className="px-4 relative overflow-hidden py-[100px]"
          style={{ backgroundColor: service.bgColor }}
        >
          {/* Subtle Background Accent */}
          <div className="absolute inset-0 pointer-events-none">
            {index % 2 === 0 ? (
              <div className="absolute -right-40 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
            ) : (
              <div className="absolute -left-40 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
            )}
          </div>

          <div className="max-w-5xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-10 lg:gap-16 items-center`}
            >
              {/* Image Gallery Section */}
              <div className="w-full lg:w-3/5">
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.4 }}
                >
                  <ServiceGallery
                    media={service.media}
                    title={service.title}
                    autoScrollInterval={4000}
                  />
                </motion.div>
              </div>

              {/* Content Section */}
              <div className="w-full lg:w-2/5">
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="space-y-6"
                >
                  <h2
                    className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-dela leading-tight uppercase text-foreground"
                  >
                    {service.title}
                  </h2>
                  <p
                    className="text-sm md:text-base leading-relaxed font-bricolage"
                    style={{ color: "rgba(248, 255, 232, 0.75)" }}
                  >
                    {service.description}
                  </p>

                  {/* CTA Button */}
                  {service.cta && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                      className="pt-4"
                    >
                      <Link href={service.cta.link} aria-label={service.cta.label}>
                        <Button className="h-12 px-6 lg:h-14 lg:px-8 text-sm lg:text-base font-semibold rounded-full group overflow-hidden relative">
                          <span className="relative z-10 flex items-center gap-2">
                            {service.cta.text}
                            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                          </span>

                          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                        </Button>
                      </Link>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      ))}
    </>
  );
};

export default ServicesList;
