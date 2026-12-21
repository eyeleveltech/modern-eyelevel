"use client";

import WavyUnderline from "@/components/shared/WavyUnderline";
import { motion } from "framer-motion";

export const QuoteSection = () => {
  const scrollAnimProps = {
    whileInView: { opacity: 1, y: 0 },
    initial: { opacity: 0, y: 30 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <>
    <section className="px-4 bg-background relative z-10 flex justify-start items-center py-[100px]">
      <div className="max-w-[1200px] mx-auto w-full">
        <motion.div
          {...scrollAnimProps}
          className="border border-white/5 rounded-2xl md:rounded-[2rem] p-8 md:p-12 lg:p-16 bg-forest-deep relative overflow-hidden flex flex-col md:flex-row gap-8 md:gap-16 items-start shadow-xl"
        >
          {/* Ambient Background Gradient */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden rounded-[2rem] z-0">
            <div className="absolute top-[-30%] left-[-10%] w-[60%] h-[60%] bg-primary/10 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-[-30%] right-[-10%] w-[60%] h-[60%] bg-primary/10 blur-[120px] rounded-full"></div>
            {/* Subtle concentric rings like the image */}
            <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[150%] rounded-full border border-primary/5 opacity-50"></div>
            <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[120%] rounded-full border border-primary/5 opacity-50"></div>
          </div>

          {/* Left Side: Eyebrow */}
          <div className="md:w-1/4 shrink-0 flex flex-col items-start relative z-10 pt-2">
            <h3 className="text-primary font-bricolage text-lg md:text-xl lg:text-xl tracking-[0.15em] uppercase font-semibold mb-4">
              WHY CLIENTS PICK EYELEVEL <WavyUnderline>FOR EVENTS</WavyUnderline>
            </h3>
          </div>

          {/* Vertical Divider (Desktop only) */}
          <div className="hidden md:block w-px h-auto self-stretch bg-white/10 relative z-10"></div>

          {/* Right Side: Quote */}
          <div className="md:w-3/4 relative z-10">
            <p className="font-bricolage text-xl md:text-2xl lg:text-[28px] text-white/90 leading-relaxed font-light">
              Most event companies focus on what happens at the venue. Most marketing agencies have never run an event on the ground. EyeLevel does both. We plan the event and its marketing together from the start, instead of stitching them together the week before.
            </p>
            <ul className="mt-8 list-disc space-y-3 pl-5 font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
              <li>We&rsquo;ve run a full league as well as one-day events, covering teams, fixtures, sponsors, broadcast and fan content.</li>
              <li>Sponsor decks, ads, branding, video and social media are all done in-house at our Chennai studio.</li>
              <li>Akmal spent 15 years on the client side across India, the US, the UK and the UAE. We know how clients want their events planned and reported.</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
 
    </>
  );
};
