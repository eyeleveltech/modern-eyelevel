"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/Header";

const links = [
  { href: "/services", label: "Our services" },
  { href: "/case-studies", label: "Our work" },
  { href: "/blog", label: "The blog" },
  { href: "/contact", label: "Contact us" },
];

export default function NotFoundClient() {
  const pathname = usePathname();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      pathname,
    );
  }, [pathname]);

  return (
    <div className="min-h-screen bg-secondary">
      <Header />

      <div className="flex min-h-screen items-center justify-center px-4 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl"
        >
          <motion.p
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6 text-8xl md:text-9xl font-dela leading-none text-primary"
          >
            404
          </motion.p>

          <h1 className="mb-4 text-3xl md:text-4xl font-dela text-foreground">
            This page doesn&apos;t exist.
          </h1>

          <p
            className="mb-6 text-lg font-bricolage"
            style={{ color: "rgba(248, 255, 232, 0.85)" }}
          >
            It may have moved when we rebuilt the site. Try one of these:
          </p>

          <nav
            aria-label="Helpful links"
            className="mb-10 flex flex-wrap justify-center gap-3"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-primary/25 px-5 py-2.5 text-sm font-medium font-bricolage text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link href="/">
            <Button
              size="lg"
              className="group rounded-full px-8 py-6 font-semibold font-bricolage hover:translate-y-1 hover:shadow-none transition-all duration-150"
              style={{
                backgroundColor: "#d0e999",
                color: "#0a0a0a",
                border: "3px solid #0a0a0a",
                boxShadow: "0 4px 0 #0a0a0a",
              }}
            >
              <Home className="mr-2 w-5 h-5" />
              Back to Home
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
