"use client";

import Link from "next/link";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  ArrowRight,
  Briefcase,
  Users,
  TrendingUp,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import WavyUnderline from "@/components/shared/WavyUnderline";
import GreenButton from "@/components/shared/GreenButton";
import { useEffect, useRef, useState } from "react";
import ClientLottie, { type ClientLottieRef } from "@/components/shared/ClientLottie";
import { openPositions, type OpenPosition } from "@/data/careers";
import faqs from "@/data/faqs";
import FAQSection from "@/components/sections/shared/FAQSection";

const benefits = [
  {
    icon: Briefcase,
    title: "Named client brands",
    description:
      "You work on named client brands. Recent work includes Right Hospitals, Her Will, VERTX and the Tamil Nadu Pickleball Association.",
  },
  {
    icon: TrendingUp,
    title: "Marketing and tech",
    description:
      "You learn across marketing and tech. Ads, content, AI video tools, websites and AI agents are all handled by one team.",
  },
  {
    icon: Zap,
    title: "AI tools every day",
    description:
      "You'll use AI tools every day, and we expect you to check what they produce before you use it.",
  },
  {
    icon: Users,
    title: "Work that goes live",
    description:
      "You'll see your work go live. Reels get posted, ad budgets get spent and websites get launched.",
  },
];

const hiringSteps = [
  {
    title: "Apply",
    description:
      "Pick a role, or send a general application with your CV and two or three pieces of work.",
  },
  {
    title: "Short call",
    description:
      "We talk about what you've done and what you want to learn.",
  },
  {
    title: "Small task",
    description:
      "A practical task that reflects the actual job, like editing a reel, planning an ad campaign or a small build.",
  },
  {
    title: "Meet the founders",
    description: "A conversation with Akmal or Jameel.",
  },
  {
    title: "Offer",
    description: "",
  },
];

const Star18 = ({ className }: { className?: string }) => {
  const points = 18;
  const outerRadius = 100;
  const innerRadius = 75;
  const cx = 100;
  const cy = 100;

  let pathData = "";
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (Math.PI * i) / points - Math.PI / 2;
    const x = Number((cx + radius * Math.cos(angle)).toFixed(4)) || 0;
    const y = Number((cy + radius * Math.sin(angle)).toFixed(4)) || 0;
    pathData += `${i === 0 ? "M" : "L"} ${x} ${y} `;
  }
  pathData += "Z";

  return (
    <svg viewBox="0 0 200 200" className={className}>
      <path d={pathData} fill="currentColor" />
    </svg>
  );
};

export default function CareersClient({
  positions,
  loadError = false,
}: {
  positions?: OpenPosition[];
  loadError?: boolean;
}) {
  const activePositions = positions ?? openPositions;
  const lottieRef1 = useRef<ClientLottieRef>(null);
  const lottieRef2 = useRef<ClientLottieRef>(null);

  const [anim1, setAnim1] = useState<unknown>(null);
  const [anim2, setAnim2] = useState<unknown>(null);

  useEffect(() => {
    Promise.all([
      fetch("/animations/walk 01.json").then((r) => r.json()),
      fetch("/animations/walk 02.json").then((r) => r.json()),
    ])
      .then(([a1, a2]) => {
        setAnim1(a1);
        setAnim2(a2);
      })
      .catch((err) => console.error("Failed to load animations:", err));
  }, []);

  const playSequence = () => {
    lottieRef1.current?.stop();
    lottieRef2.current?.stop();
    lottieRef1.current?.goToAndStop(0, true);
    lottieRef2.current?.goToAndStop(0, true);

    lottieRef1.current?.setSpeed(1.5);
    lottieRef1.current?.goToAndPlay(0, true);
  };

  const heroRef = useRef<HTMLElement | null>(null);
  const hasPlayedInitial = useRef(false);
  const hasLeftHero = useRef(false);

  useEffect(() => {
    if (anim1 && anim2 && !hasPlayedInitial.current) {
      playSequence();
      hasPlayedInitial.current = true;
    }
  }, [anim1, anim2]);

  useEffect(() => {
    if (!heroRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (hasLeftHero.current && anim1 && anim2) {
            playSequence();
            hasLeftHero.current = false;
          }
        } else {
          hasLeftHero.current = true;
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, [anim1, anim2]);

  return (
    <div className="min-h-screen overflow-hidden bg-secondary">
      <Header />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="px-4 relative lg:min-h-screen flex flex-col items-center justify-center py-[100px]"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 m-auto w-[350px] md:w-[600px] lg:w-[750px] h-[350px] md:h-[600px] lg:h-[750px] text-forest-dark/60 pointer-events-none"
        >
          <Star18 className="w-full h-full" />
        </motion.div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/8 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-2xl" />
          <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-secondary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <GreenButton>Careers</GreenButton>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-dela mb-6 uppercase text-primary"
          >
            <span className="relative inline-block">
              CAREER
              <span className="relative inline-block">
                S
                {anim1 && (
                  <ClientLottie
                    lottieRef={lottieRef1}
                    animationData={anim1}
                    autoplay={false}
                    loop={false}
                    onComplete={() => {
                      lottieRef2.current?.setSpeed(1);
                      lottieRef2.current?.goToAndPlay(0, true);
                    }}
                    className="pointer-events-none absolute top-[8%] right-[30px] w-[75px] md:top-[8%] md:right-[51px] md:w-[120px] lg:top-[8%] lg:right-20 lg:w-[190px]"
                  />
                )}
              </span>
            </span>{" "}

            AT{" "}
            <span className="relative inline-block">
              EYELEVE
              <span className="relative inline-block">
                L
                {anim2 && (
                  <ClientLottie
                    lottieRef={lottieRef2}
                    animationData={anim2}
                    autoplay={false}
                    loop={false}
                    className="pointer-events-none absolute top-[5%] left-0 w-[55px] md:top-[5%] md:left-0 md:w-[85px] lg:top-[5%] lg:left-0 lg:w-[135px]"
                  />
                )}
              </span>
            </span>{" "}
            <span className="text-4xl md:text-6xl lg:text-7xl">
              GROWTH <WavyUnderline>STUDIO</WavyUnderline>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl max-w-3xl mx-auto font-bricolage"
            style={{ color: "rgba(248, 255, 232, 0.7)" }}
          >
            EyeLevel Growth Studio is hiring marketers, video editors, designers
            and developers in Chennai. You&apos;ll work on real client brands,
            not practice projects: hospitals, D2C brands, sports leagues and
            companies abroad. We hire full-time staff and interns. See the open
            roles below, or send a general application.
          </motion.p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="px-4 relative bg-background py-[100px]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <GreenButton>Why join us</GreenButton>
            <h2 className="text-3xl md:text-5xl font-dela uppercase text-primary">
              What is it like to work at <WavyUnderline>EyeLevel?</WavyUnderline>
            </h2>
            <p
              className="mt-6 text-base md:text-lg font-bricolage"
              style={{ color: "rgba(248, 255, 232, 0.7)" }}
            >
              You&apos;ll work closely with the founders and the rest of the team.
              The person planning a campaign usually sits in the same room as
              the person editing the reel.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-[40px] md:rounded-[60px] p-8 md:p-12"
            style={{
              backgroundColor: "#F8FFE8",
              border: "3px solid #0a0a0a",
              boxShadow: "0 6px 0 #0a0a0a",
            }}
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center flex flex-col items-center justify-between"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 mx-auto"
                    style={{
                      backgroundColor: "#e8f0d8",
                      border: "2px solid #0a0a0a",
                    }}
                  >
                    <benefit.icon className="w-7 h-7 text-forest-dark" />
                  </div>
                  <h3 className="text-lg font-dela mb-2 uppercase text-primary-foreground">
                    {benefit.title}
                  </h3>
                  <p
                    className="text-sm font-bricolage"
                    style={{ color: "rgba(10, 10, 10, 0.7)" }}
                  >
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
            <p
              className="mt-10 border-t border-black/10 pt-6 text-center text-sm md:text-base font-bricolage"
              style={{ color: "rgba(10, 10, 10, 0.75)" }}
            >
              <strong>Work setup:</strong> On-site at our office in Ekkatuthangal,
              Chennai.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Open Positions */}
      <section
        className="px-4 relative border-t border-b py-[100px]"
        style={{
          backgroundColor: "#253e35",
          borderColor: "rgba(248, 255, 232, 0.15)",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <GreenButton>Now hiring</GreenButton>
            <h2 className="text-3xl md:text-5xl font-dela uppercase text-primary">
              Open <WavyUnderline>roles</WavyUnderline>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-[40px] p-8 md:p-10"
            style={{
              backgroundColor: "#F8FFE8",
              border: "3px solid #0a0a0a",
              boxShadow: "0 6px 0 #0a0a0a",
            }}
          >
            <div className="space-y-4">
              {loadError ? (
                <div className="rounded-2xl border-2 border-[#0a0a0a] bg-white/70 p-8 text-center font-bricolage text-[#173229]">
                  <p className="font-semibold mb-1">
                    Open roles are temporarily unavailable.
                  </p>
                  <p className="text-sm opacity-75">
                    Please refresh in a moment or send us a general application below.
                  </p>
                </div>
              ) : activePositions.length === 0 ? (
                <div className="rounded-2xl border-2 border-[#0a0a0a] bg-white/70 p-8 text-center font-bricolage text-[#173229]">
                  <p className="font-semibold mb-1">
                    No open roles right now.
                  </p>
                  <p className="text-sm opacity-75">
                    Send a general application and we&apos;ll keep it on file.
                  </p>
                </div>
              ) : (
              activePositions.map((position, index) => (
                <motion.div
                  key={position.slug || position.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div
                    className="rounded-2xl p-6 transition-all duration-300 hover:bg-[#e8f0d8]"
                    style={{
                      backgroundColor: "rgba(23, 50, 41, 0.05)",
                      border: "2px solid #0a0a0a",
                    }}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className="text-xs px-3 py-1 rounded-full font-medium font-bricolage"
                            style={{
                              backgroundColor: "#173229",
                              color: "#F8FFE8",
                            }}
                          >
                            {position.department}
                          </span>
                        </div>
                        <Link
                          href={`/careers/${position.slug}`}
                          className="inline-block"
                        >
                          <h3 className="text-xl font-dela mb-2 transition-colors uppercase hover:text-forest-dark text-primary-foreground">
                            {position.title}
                          </h3>
                        </Link>
                        <p
                          className="text-sm mb-3 font-bricolage"
                          style={{ color: "rgba(10, 10, 10, 0.7)" }}
                        >
                          {position.description}
                        </p>
                        <div
                          className="flex items-center gap-4 text-sm font-bricolage"
                          style={{ color: "rgba(10, 10, 10, 0.5)" }}
                        >
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {position.type}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {position.location}
                          </span>
                        </div>
                      </div>

                      <Button asChild className="rounded-full shrink-0">
                        <Link href={`/careers/${position.slug}`}>
                          View role
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hiring steps */}
      <section className="px-4 relative bg-background pt-[100px] pb-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <GreenButton>The process</GreenButton>
            <h2 className="text-3xl md:text-5xl font-dela uppercase text-primary">
              How does <WavyUnderline>hiring work?</WavyUnderline>
            </h2>
          </motion.div>
          <ol className="space-y-4">
            {hiringSteps.map((step, index) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-4 md:gap-6 rounded-2xl p-6 bg-primary/10 border-2 border-primary/10"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-dela text-sm text-forest-dark">
                  {index + 1}
                </span>
                <div className={step.description ? "" : "self-center"}>
                  <h3 className="text-lg font-dela uppercase text-white">
                    {step.title}
                  </h3>
                  {step.description && (
                    <p
                      className="mt-2 text-sm md:text-base font-bricolage leading-relaxed"
                      style={{ color: "rgba(248, 255, 232, 0.7)" }}
                    >
                      {step.description}
                    </p>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* faqs */}
      <FAQSection faqs={faqs["Careers"]} />

      <section className="px-4 relative overflow-hidden bg-secondary py-[100px]">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-dela mb-6 uppercase text-primary">
              DON'T SEE YOUR <WavyUnderline>ROLE?</WavyUnderline>
            </h2>

            <p
              className="text-lg mb-8 font-bricolage"
              style={{ color: "rgba(248, 255, 232, 0.7)" }}
            >
              We&apos;re always happy to meet good people. Send us your CV, a few
              pieces of work and a short note on what you&apos;d like to do here.
            </p>

            <Button
              asChild
              size="lg"
              className="group px-10 py-7 text-base md:text-lg font-semibold"
            >
              <Link href="/careers/general-application">
                Send a general application
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <EnhancedFooter showCTA={false} mascotBgClass="bg-background" />
    </div>
  );
}
