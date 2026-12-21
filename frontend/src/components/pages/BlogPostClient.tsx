"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Share2,
  Twitter,
  Linkedin,
  Facebook,
  Link as LinkIcon,
  ArrowRight,
} from "lucide-react";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  type BlogCategoryDTO,
  type BlogPostDetailDTO,
  type BlogPostSummaryDTO,
  formatBlogDate,
} from "@/lib/blogApi";
import ReactMarkdown from "react-markdown";

const BlogPostClient = ({
  post,
  relatedPosts,
  categories,
}: {
  post: BlogPostDetailDTO;
  relatedPosts: BlogPostSummaryDTO[];
  categories: BlogCategoryDTO[];
}) => {
  const router = useRouter();
  const { toast } = useToast();

  const handleShare = (platform: string) => {
    if (typeof window === "undefined") return;

    const url = window.location.href;
    const text = post.title;

    let shareUrl = "";
    switch (platform) {
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
        break;
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case "copy":
        navigator.clipboard.writeText(url);
        toast({
          title: "Link copied!",
          description: "The article link has been copied to your clipboard.",
        });
        return;
    }

    if (shareUrl) {
      window.open(shareUrl, "_blank", "width=600,height=400");
    }
  };

  const categoryItems = [
    { name: "All Blogs", slug: null as string | null, href: "/blog" },
    ...categories.map((category) => ({
      name: category.name,
      slug: category.slug,
      href: `/blog/category/${category.slug}`,
    })),
  ];

  return (
    <div className="min-h-screen bg-secondary">
      <Header />

      <section className="relative py-[100px]">
        <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#253e35]/50 via-transparent to-[#253e35]" />
          <img
            loading="eager"
            fetchPriority="high"
            src={post.imageUrl}
            alt={post.imageAlt || post.title}
            title={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto px-4 pb-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto"
              >
                <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold font-bricolage mb-4 bg-primary text-primary-foreground">
                  {post.category.name}
                </span>
                <h1 className="font-dela text-2xl md:text-4xl lg:text-5xl text-foreground uppercase mb-4">
                  {post.title}
                </h1>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 border-b border-[rgba(226,254,165,0.1)] py-[100px]">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => router.push("/blog")}
              className="flex items-center gap-2 text-[rgba(248,255,232,0.7)] hover:text-primary transition-colors w-fit"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Blog
            </motion.button>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap items-center gap-4 md:gap-6 text-sm font-bricolage"
              style={{ color: "rgba(248, 255, 232, 0.6)" }}
            >
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Published {formatBlogDate(post.publishedAt)}
                {post.updatedAt &&
                  formatBlogDate(post.updatedAt) !==
                    formatBlogDate(post.publishedAt) &&
                  ` · Last updated ${formatBlogDate(post.updatedAt)}`}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                By {post.author.name}
                {post.author.role && `, ${post.author.role}`}
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      <article className="py-12 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-[1fr_auto] gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="prose prose-invert max-w-none prose-headings:font-dela prose-headings:uppercase prose-h2:text-primary prose-h3:text-primary prose-p:font-bricolage prose-p:text-[rgba(248,255,232,0.86)] prose-li:font-bricolage prose-li:text-[rgba(248,255,232,0.86)] prose-li:marker:text-primary prose-ul:pl-6 prose-ul:my-6 prose-li:my-2 prose-strong:text-foreground"
              >
                <ReactMarkdown>{post.contentMarkdown}</ReactMarkdown>

                <div
                  className="mt-10 rounded-3xl p-6 md:p-8 text-center not-prose"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(226, 254, 165, 0.12), rgba(248, 255, 232, 0.04))",
                    border: "1px solid rgba(226, 254, 165, 0.18)",
                  }}
                >
                  <h3 className="font-dela text-xl md:text-2xl text-foreground uppercase mb-3">
                    {post.ctaHeading}
                  </h3>
                  <p
                    className="font-bricolage text-base mb-6"
                    style={{ color: "rgba(248, 255, 232, 0.78)" }}
                  >
                    {post.ctaDescription}
                  </p>
                  <Button
                    onClick={() => router.push(post.ctaBtnLink || "/services")}
                    className="rounded-full px-7 py-6 font-semibold font-bricolage bg-primary text-primary-foreground"
                  >
                    {post.ctaBtnText}
                  </Button>
                </div>

                <div className="mt-12 pt-8 border-t border-[rgba(226,254,165,0.1)]">
                  <p
                    className="text-sm font-medium mb-4"
                    style={{ color: "rgba(248, 255, 232, 0.5)" }}
                  >
                    Tags:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-2 rounded-full text-sm font-bricolage"
                        style={{
                          backgroundColor: "rgba(226, 254, 165, 0.1)",
                          color: "#E2FEA5",
                          border: "1px solid rgba(226, 254, 165, 0.2)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.aside
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="lg:w-68 space-y-8"
              >
                <div
                  className="p-4 rounded-2xl"
                  style={{
                    backgroundColor: "rgba(248, 255, 232, 0.03)",
                    border: "1px solid rgba(226, 254, 165, 0.1)",
                  }}
                >
                  <p className="font-dela text-lg text-foreground mb-4">
                    Categories
                  </p>
                  <div className="flex flex-col gap-2">
                    {categoryItems.map((category) => {
                      const isActive = category.slug === post.category.slug;

                      return (
                        <Link
                          key={category.name}
                          href={category.href}
                          className="rounded-xl px-4 py-3 text-sm font-bricolage transition-colors"
                          style={{
                            backgroundColor: isActive
                              ? "rgba(226, 254, 165, 0.15)"
                              : "rgba(248, 255, 232, 0.03)",
                            color: isActive ? "#E2FEA5" : "#F8FFE8",
                            border: isActive
                              ? "1px solid rgba(226, 254, 165, 0.35)"
                              : "1px solid rgba(226, 254, 165, 0.1)",
                          }}
                        >
                          {category.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div
                  className="p-4 rounded-2xl sticky top-40"
                  style={{
                    backgroundColor: "rgba(248, 255, 232, 0.03)",
                    border: "1px solid rgba(226, 254, 165, 0.1)",
                  }}
                >
                  <p className="font-dela text-lg text-foreground mb-4 flex items-center gap-2">
                    <Share2 className="w-5 h-5 text-primary" />
                    Share Article
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => handleShare("twitter")}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                      style={{ backgroundColor: "rgba(226, 254, 165, 0.1)" }}
                    >
                      <Twitter className="w-5 h-5 text-primary" />
                    </button>
                    <button
                      onClick={() => handleShare("linkedin")}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                      style={{ backgroundColor: "rgba(226, 254, 165, 0.1)" }}
                    >
                      <Linkedin className="w-5 h-5 text-primary" />
                    </button>
                    <button
                      onClick={() => handleShare("facebook")}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                      style={{ backgroundColor: "rgba(226, 254, 165, 0.1)" }}
                    >
                      <Facebook className="w-5 h-5 text-primary" />
                    </button>
                    <button
                      onClick={() => handleShare("copy")}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                      style={{ backgroundColor: "rgba(226, 254, 165, 0.1)" }}
                    >
                      <LinkIcon className="w-5 h-5 text-primary" />
                    </button>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[rgba(226,254,165,0.1)]">
                    <p
                      className="text-sm mb-4"
                      style={{ color: "rgba(248, 255, 232, 0.5)" }}
                    >
                      Written by
                    </p>
                    <div className="flex items-center justify-center gap-3">
                      {post.author.imageUrl ? (
                        <img
                          loading="lazy"
                          src={post.author.imageUrl}
                          alt={post.author.name}
                          title={post.author.name}
                          className="size-12 rounded-full object-cover"
                        />
                      ) : (
                        <div className="size-12 bg-primary text-forest-muted text-3xl font-bold rounded-full flex items-center justify-center">
                          <span>{post.author.name.charAt(0)}</span>
                        </div>
                      )}

                      <div>
                        <p className="font-dela text-foreground">
                          {post.author.name}
                        </p>
                        <p
                          className="text-sm font-bricolage"
                          style={{ color: "rgba(248, 255, 232, 0.5)" }}
                        >
                          {post.author.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.aside>
            </div>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="px-4 bg-background py-[100px]">
          <div className="container mx-auto">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <p className="uppercase tracking-[0.3em] text-sm mb-4 font-bricolage text-primary">
                  Keep Reading
                </p>
                <h2 className="text-3xl md:text-4xl font-dela text-foreground">
                  Related Articles
                </h2>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedPosts.map((relatedPost, index) => (
                  <motion.article
                    key={relatedPost.slug}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group"
                  >
                    <Link href={`/blog/${relatedPost.slug}`}>
                      <div
                        className="rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2"
                        style={{
                          backgroundColor: "rgba(248, 255, 232, 0.03)",
                          border: "1px solid rgba(226, 254, 165, 0.1)",
                        }}
                      >
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <img
                            loading="lazy"
                            src={relatedPost.imageUrl}
                            alt={relatedPost.imageAlt || relatedPost.title}
                            title={relatedPost.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <span
                            className="absolute top-4 left-4 text-xs font-semibold px-3 py-1.5 rounded-full font-bricolage"
                            style={{
                              backgroundColor: "#E2FEA5",
                              color: "#0a0a0a",
                            }}
                          >
                            {relatedPost.category.name}
                          </span>
                        </div>
                        <div className="p-6">
                          <p
                            className="text-sm mb-2 font-bricolage"
                            style={{ color: "rgba(248, 255, 232, 0.5)" }}
                          >
                            {formatBlogDate(relatedPost.publishedAt)} |{" "}
                            {relatedPost.readTime}
                          </p>
                          <h3 className="font-dela text-lg text-foreground group-hover:text-primary transition-colors">
                            {relatedPost.title}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="px-4 bg-secondary py-[100px]">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-dela text-3xl md:text-4xl text-foreground uppercase mb-6">
                Ready to Transform Your Brand?
              </h2>
              <p
                className="text-lg font-bricolage mb-8"
                style={{ color: "rgba(248, 255, 232, 0.7)" }}
              >
                Let's discuss how we can help you achieve your marketing goals.
              </p>
              <Button
                onClick={() => router.push("/contact")}
                size="lg"
                className="group rounded-full px-10 py-7 text-base md:text-lg font-semibold font-bricolage hover:translate-y-1 hover:shadow-none transition-all duration-150"
                style={{
                  backgroundColor: "#FCFAC2",
                  color: "#0a0a0a",
                  border: "3px solid #0a0a0a",
                  boxShadow: "0 4px 0 #0a0a0a",
                }}
              >
                Get in Touch
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <EnhancedFooter showCTA={false} mascotBgClass="bg-background" />
    </div>
  );
};

export default BlogPostClient;
