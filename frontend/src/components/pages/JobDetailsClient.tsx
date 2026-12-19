"use client";

import { useRouter } from "next/navigation";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { motion } from "framer-motion";
import {
  MapPin,
  ArrowRight,
  ArrowLeft,
  Briefcase,
  Share2,
  Calendar,
  Users,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { JobListing } from "@/data/careers";
import type { JobCustomSection } from "@/lib/recruitmentApi";

export type JobDetailView = JobListing & {
  slug?: string;
  acceptingApplications?: boolean;
  qualifications?: string[];
  customSections?: JobCustomSection[] | null;
};

export default function JobDetailsClient({ job }: { job: JobDetailView }) {
  const router = useRouter();
  const isAccepting = job.acceptingApplications !== false;

  const handleApply = () => {
    if (!isAccepting) return;
    const params = new URLSearchParams();
    if (job.slug) params.set("job", job.slug);
    params.set("position", job.title);
    router.push(`/apply?${params.toString()}`);
  };

  const handleShare = async () => {
    if (typeof window === "undefined") return;

    if (navigator.share) {
      await navigator.share({
        title: `${job.title} at Eyelevel Growth Studio`,
        text: job.shortDescription,
        url: window.location.href,
      });
      return;
    }

    await navigator.clipboard.writeText(window.location.href);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-secondary">
      <Header />

      <main className="px-4 pt-32 pb-[100px]">
        <div className="max-w-4xl mx-auto">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => router.push("/careers")}
            className="flex items-center gap-2 text-[rgba(248,255,232,0.7)] hover:text-primary mb-8 transition-colors font-bricolage"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Careers
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs px-3 py-1 rounded-full font-medium font-bricolage bg-primary text-secondary">
                Eyelevel Growth Studio
              </span>
              <span className="text-xs px-3 py-1 rounded-full font-medium font-bricolage bg-background text-foreground">
                {job.type}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-dela mb-4 uppercase text-foreground">
              {job.title}
            </h1>

            <div
              className="flex flex-wrap items-center gap-4 text-sm font-bricolage"
              style={{ color: "rgba(248, 255, 232, 0.7)" }}
            >
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {job.location}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Posted on {job.datePosted}
              </span>
              <span className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                {job.department}
              </span>
              {job.experience && (
                <span className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  {job.experience}
                </span>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            {isAccepting ? (
              <Button size="lg" className="rounded-full" onClick={handleApply}>
                Apply Now
                <ArrowRight className="ml-2 w-5 h-5 " />
              </Button>
            ) : (
              <div className="rounded-full border border-red-400/40 bg-red-500/15 px-6 py-3 text-sm font-semibold text-red-200 font-bricolage">
                Applications Closed
              </div>
            )}
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 py-6 text-base font-semibold font-bricolage"
              style={{
                backgroundColor: "transparent",
                color: "#F8FFE8",
                border: "2px solid rgba(248, 255, 232, 0.3)",
              }}
              onClick={() => {
                void handleShare();
              }}
            >
              <Share2 className="mr-2 w-5 h-5" />
              Share Job
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            {job.aboutCompany && (
            <div
              className="rounded-2xl p-6 md:p-8"
              style={{
                backgroundColor: "#173229",
                border: "1px solid rgba(226, 254, 165, 0.1)",
              }}
            >
              <h2 className="font-dela text-2xl mb-4 uppercase text-primary">
                About Eyelevel Growth Studio
              </h2>
              <p
                className="font-bricolage whitespace-pre-line"
                style={{ color: "rgba(248, 255, 232, 0.8)" }}
              >
                {job.aboutCompany}
              </p>
            </div>
            )}

            {job.responsibilities.length > 0 && (
            <div
              className="rounded-2xl p-6 md:p-8"
              style={{
                backgroundColor: "#173229",
                border: "1px solid rgba(226, 254, 165, 0.1)",
              }}
            >
              <h2 className="font-dela text-2xl mb-4 uppercase text-primary">
                Roles and Responsibilities
              </h2>
              <ul className="space-y-3">
                {job.responsibilities.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 font-bricolage"
                    style={{ color: "rgba(248, 255, 232, 0.8)" }}
                  >
                    <CheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            )}

            {job.whatYouGet && job.whatYouGet.length > 0 && (
              <div
                className="rounded-2xl p-6 md:p-8"
                style={{
                  backgroundColor: "#173229",
                  border: "1px solid rgba(226, 254, 165, 0.1)",
                }}
              >
                <h2 className="font-dela text-2xl mb-4 uppercase text-primary">
                  What You Get
                </h2>
                <ul className="space-y-3">
                  {job.whatYouGet.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 font-bricolage"
                      style={{ color: "rgba(248, 255, 232, 0.8)" }}
                    >
                      <CheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {job.requirements.length > 0 && (
            <div
              className="rounded-2xl p-6 md:p-8"
              style={{
                backgroundColor: "#173229",
                border: "1px solid rgba(226, 254, 165, 0.1)",
              }}
            >
              <h2 className="font-dela text-2xl mb-4 uppercase text-primary">
                Requirements
              </h2>
              <ul className="space-y-3">
                {job.requirements.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 font-bricolage"
                    style={{ color: "rgba(248, 255, 232, 0.8)" }}
                  >
                    <CheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            )}

            {job.qualifications && job.qualifications.length > 0 && (
              <div
                className="rounded-2xl p-6 md:p-8"
                style={{
                  backgroundColor: "#173229",
                  border: "1px solid rgba(226, 254, 165, 0.1)",
                }}
              >
                <h2 className="font-dela text-2xl mb-4 uppercase text-primary">
                  Qualifications
                </h2>
                <ul className="space-y-3">
                  {job.qualifications.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 font-bricolage"
                      style={{ color: "rgba(248, 255, 232, 0.8)" }}
                    >
                      <CheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {job.qualities.length > 0 && (
            <div
              className="rounded-2xl p-6 md:p-8"
              style={{
                backgroundColor: "#173229",
                border: "1px solid rgba(226, 254, 165, 0.1)",
              }}
            >
              <h2 className="font-dela text-2xl mb-4 uppercase text-primary">
                Qualities We Look For
              </h2>
              <ul className="space-y-3">
                {job.qualities.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 font-bricolage"
                    style={{ color: "rgba(248, 255, 232, 0.8)" }}
                  >
                    <CheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            )}

            {job.customSections &&
              job.customSections.map((section) => (
                <div
                  key={section.id}
                  className="rounded-2xl p-6 md:p-8"
                  style={{
                    backgroundColor: "#173229",
                    border: "1px solid rgba(226, 254, 165, 0.1)",
                  }}
                >
                  <h2 className="font-dela text-2xl mb-4 uppercase text-primary">
                    {section.heading}
                  </h2>
                  <ul className="space-y-3">
                    {section.items.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 font-bricolage"
                        style={{ color: "rgba(248, 255, 232, 0.8)" }}
                      >
                        <CheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

            <div
              className="rounded-2xl p-6 md:p-8"
              style={{
                backgroundColor: "#173229",
                border: "1px solid rgba(226, 254, 165, 0.1)",
              }}
            >
              <h2 className="font-dela text-2xl mb-4 uppercase text-primary">
                Why Work With Us?
              </h2>
              <p
                className="font-bricolage mb-4"
                style={{ color: "rgba(248, 255, 232, 0.8)" }}
              >
                Our team is our most valuable resource! At Eyelevel, each one of
                us is a dynamic superstar. We have carefully bred an ecosystem
                which hires nothing but incredibly and exceptionally talented
                people who can dream, collaborate, experiment and break new
                grounds.
              </p>
              <ul className="space-y-3">
                {job.benefits.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 font-bricolage"
                    style={{ color: "rgba(248, 255, 232, 0.8)" }}
                  >
                    <CheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="rounded-2xl p-8 text-center"
              style={{
                backgroundColor: "#F8FFE8",
                border: "3px solid #0a0a0a",
                boxShadow: "0 6px 0 #0a0a0a",
              }}
            >
              <h2 className="font-dela text-2xl mb-4 uppercase text-primary-foreground">
                Ready to Join Our Team?
              </h2>
              <p
                className="font-bricolage mb-6"
                style={{ color: "rgba(10, 10, 10, 0.7)" }}
              >
                Passionate about digital marketing and eager to make an impact?
                We'd love to hear from you.
              </p>
              <Button
                size="lg"
                className="group px-10 py-6 text-base font-semibold"
                onClick={handleApply}
              >
                Apply Now
                <ArrowRight className="ml-2 w-5 h-5 " />
              </Button>
            </div>
          </motion.div>
        </div>
      </main>

      <EnhancedFooter showCTA={false} mascotBgClass="bg-secondary" />
    </div>
  );
}
