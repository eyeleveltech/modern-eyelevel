"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import {
  ArrowLeft,
  Eye,
  FileEdit,
  ImagePlus,
  Loader2,
  Save,
  UserPlus,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import {
  BlogAuthorDTO,
  BlogCategoryDTO,
  PostStatus,
  createAdminAuthor,
  createAdminPost,
  fetchAdminAuthors,
  fetchAdminCategories,
  fetchAdminPostById,
  resolveMediaUrl,
  updateAdminPost,
  uploadAdminImage,
} from "@/lib/blogApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function toDatetimeLocalValue(iso?: string): string {
  const date = iso ? new Date(iso) : new Date();
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

interface PostEditorFormProps {
  mode: "create" | "edit";
  postId?: string;
}

export function PostEditorForm({ mode, postId }: PostEditorFormProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editorTab, setEditorTab] = useState<"write" | "preview">("write");

  const [categories, setCategories] = useState<BlogCategoryDTO[]>([]);
  const [authors, setAuthors] = useState<BlogAuthorDTO[]>([]);

  // Core post fields
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(mode === "edit");
  const [excerpt, setExcerpt] = useState("");
  const [contentMarkdown, setContentMarkdown] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [status, setStatus] = useState<PostStatus>("DRAFT");
  const [publishedAtLocal, setPublishedAtLocal] = useState(toDatetimeLocalValue());
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [readTime, setReadTime] = useState("");
  const [tagsText, setTagsText] = useState("");

  // SEO fields
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [keywordsText, setKeywordsText] = useState("");

  // Inline CTA fields
  const [ctaHeading, setCtaHeading] = useState(
    "Ready to Turn Insights Into Revenue?"
  );
  const [ctaDescription, setCtaDescription] = useState(
    "Book a strategy session with EyeLevel Growth Studio to build repeatable marketing systems for your brand."
  );
  const [ctaBtnText, setCtaBtnText] = useState("Book a Strategy Call");
  const [ctaBtnLink, setCtaBtnLink] = useState("/booking");

  // Quick inline author form
  const [showNewAuthor, setShowNewAuthor] = useState(false);
  const [newAuthorName, setNewAuthorName] = useState("");
  const [newAuthorRole, setNewAuthorRole] = useState("");
  const [creatingAuthor, setCreatingAuthor] = useState(false);

  const loadInitialData = useCallback(async () => {
    setLoading(true);
    try {
      const [cats, auths] = await Promise.all([
        fetchAdminCategories(),
        fetchAdminAuthors(),
      ]);
      setCategories(cats);
      setAuthors(auths);

      if (mode === "edit" && postId) {
        const post = await fetchAdminPostById(postId);
        setTitle(post.title);
        setSlug(post.slug);
        setSlugEdited(true);
        setExcerpt(post.excerpt);
        setContentMarkdown(post.contentMarkdown);
        setCategoryId(post.category.id);
        setAuthorId(post.author.id);
        setStatus(post.status);
        setPublishedAtLocal(toDatetimeLocalValue(post.publishedAt));
        setImageUrl(post.imageUrl);
        setImageAlt(post.imageAlt);
        setReadTime(post.readTime);
        setTagsText(post.tags.join(", "));
        setSeoTitle(post.seoTitle);
        setSeoDescription(post.seoDescription);
        setKeywordsText(post.keywords.join(", "));
        setCtaHeading(post.ctaHeading);
        setCtaDescription(post.ctaDescription);
        setCtaBtnText(post.ctaBtnText);
        setCtaBtnLink(post.ctaBtnLink);
      } else {
        if (cats[0]) setCategoryId(cats[0].id);
        if (auths[0]) setAuthorId(auths[0].id);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load editor data");
    } finally {
      setLoading(false);
    }
  }, [mode, postId]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const uploaded = await uploadAdminImage(file);
      setImageUrl(uploaded.url);
      if (!imageAlt.trim() && title.trim()) {
        setImageAlt(title.trim());
      }
      toast.success("Cover image uploaded");
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Image upload failed (check S3 credentials or paste an image URL)"
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleCreateAuthor() {
    if (!newAuthorName.trim() || !newAuthorRole.trim()) {
      toast.error("Author name and role are required");
      return;
    }

    setCreatingAuthor(true);
    try {
      const created = await createAdminAuthor({
        name: newAuthorName.trim(),
        role: newAuthorRole.trim(),
      });
      setAuthors((prev) => [...prev, created]);
      setAuthorId(created.id);
      setNewAuthorName("");
      setNewAuthorRole("");
      setShowNewAuthor(false);
      toast.success(`Added author "${created.name}"`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to add author");
    } finally {
      setCreatingAuthor(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!title.trim() || !excerpt.trim() || !contentMarkdown.trim()) {
      toast.error("Title, excerpt, and article markdown content are required");
      return;
    }
    if (!categoryId || !authorId) {
      toast.error("Please select a category and an author");
      return;
    }
    if (!imageUrl.trim()) {
      toast.error("Please upload a cover image or enter an image URL");
      return;
    }

    setSaving(true);
    try {
      const tags = tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      const keywords = keywordsText
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean);

      const publishedAtIso = publishedAtLocal
        ? new Date(publishedAtLocal).toISOString()
        : undefined;

      const payload = {
        title: title.trim(),
        slug: slug.trim() || undefined,
        excerpt: excerpt.trim(),
        contentMarkdown,
        imageUrl: imageUrl.trim(),
        imageAlt: imageAlt.trim() || title.trim(),
        readTime: readTime.trim() || undefined,
        status,
        publishedAt: publishedAtIso,
        seoTitle: seoTitle.trim() || undefined,
        seoDescription: seoDescription.trim() || undefined,
        keywords,
        tags,
        ctaHeading: ctaHeading.trim(),
        ctaDescription: ctaDescription.trim(),
        ctaBtnText: ctaBtnText.trim(),
        ctaBtnLink: ctaBtnLink.trim(),
        authorId,
        categoryId,
      };

      if (mode === "edit" && postId) {
        const updated = await updateAdminPost(postId, payload);
        toast.success("Post updated and cache revalidated");
        setSlug(updated.slug);
        setReadTime(updated.readTime);
      } else {
        const created = await createAdminPost(payload);
        toast.success("Post created");
        router.replace(`/admin/posts/${created.id}/edit`);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save post");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="py-24 flex items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-[#E2FEA5]" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="p-2 rounded-lg border border-[#F8FFE8]/15 bg-[#122720] text-[#F8FFE8]/80 hover:text-[#E2FEA5] transition-colors"
            title="Back to posts"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-[#F8FFE8]">
              {mode === "edit" ? "Edit Blog Post" : "New Blog Post"}
            </h1>
            <p className="text-xs text-[#F8FFE8]/60">
              Changes automatically revalidate the live Next.js blog cache on publish
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {mode === "edit" && status === "PUBLISHED" && slug && (
            <Button
              asChild
              type="button"
              variant="outline"
              className="border-[#F8FFE8]/25 bg-[#122720] text-[#F8FFE8] hover:bg-[#253e35]"
            >
              <Link href={`/blog/${slug}`} target="_blank">
                <ExternalLink className="mr-2 h-4 w-4" />
                View Live
              </Link>
            </Button>
          )}
          <Button
            type="submit"
            disabled={saving}
            className="bg-[#E2FEA5] text-[#173229] hover:bg-[#d5f88c] font-semibold"
          >
            {saving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                {mode === "edit" ? "Save Changes" : "Publish / Save"}
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Content Column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="post-title" className="text-[#F8FFE8]/90">
                Title *
              </Label>
              <Input
                id="post-title"
                required
                placeholder="Enter article headline..."
                value={title}
                onChange={(e) => {
                  const next = e.target.value;
                  setTitle(next);
                  if (!slugEdited) {
                    setSlug(slugify(next));
                  }
                }}
                className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40 text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="post-slug" className="text-[#F8FFE8]/90">
                URL Slug
              </Label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#F8FFE8]/55 whitespace-nowrap">
                  /blog/
                </span>
                <Input
                  id="post-slug"
                  placeholder="auto-generated-from-title"
                  value={slug}
                  onChange={(e) => {
                    setSlugEdited(true);
                    setSlug(slugify(e.target.value));
                  }}
                  className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="post-excerpt" className="text-[#F8FFE8]/90">
                Excerpt *
              </Label>
              <Textarea
                id="post-excerpt"
                required
                rows={3}
                placeholder="Short summary shown on blog archive cards..."
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
              />
            </div>
          </div>

          {/* Markdown Editor */}
          <div className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] overflow-hidden">
            <div className="px-6 py-3.5 border-b border-[#F8FFE8]/15 flex items-center justify-between">
              <Label htmlFor="post-markdown" className="text-[#F8FFE8]/90 font-semibold">
                Article Body (Markdown) *
              </Label>
              <div className="inline-flex rounded-lg bg-[#173229] p-1 border border-[#F8FFE8]/15">
                <button
                  type="button"
                  onClick={() => setEditorTab("write")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    editorTab === "write"
                      ? "bg-[#E2FEA5] text-[#173229]"
                      : "text-[#F8FFE8]/75 hover:text-[#F8FFE8]"
                  }`}
                >
                  <FileEdit className="h-3.5 w-3.5" />
                  Write
                </button>
                <button
                  type="button"
                  onClick={() => setEditorTab("preview")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    editorTab === "preview"
                      ? "bg-[#E2FEA5] text-[#173229]"
                      : "text-[#F8FFE8]/75 hover:text-[#F8FFE8]"
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview
                </button>
              </div>
            </div>

            {editorTab === "write" ? (
              <div className="p-6">
                <Textarea
                  id="post-markdown"
                  required
                  rows={22}
                  placeholder="## Introduction&#10;&#10;Write your blog article in Markdown..."
                  value={contentMarkdown}
                  onChange={(e) => setContentMarkdown(e.target.value)}
                  className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40 font-mono text-sm leading-relaxed"
                />
              </div>
            ) : (
              <div className="p-6 min-h-[420px] prose prose-invert max-w-none prose-headings:text-[#F8FFE8] prose-a:text-[#E2FEA5] prose-strong:text-[#F8FFE8]">
                {contentMarkdown.trim() ? (
                  <ReactMarkdown>{contentMarkdown}</ReactMarkdown>
                ) : (
                  <p className="text-[#F8FFE8]/50 italic">Nothing to preview yet.</p>
                )}
              </div>
            )}
          </div>

          {/* Inline CTA & SEO */}
          <div className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-6 space-y-5">
            <h2 className="text-base font-semibold text-[#F8FFE8]">
              SEO Metadata
            </h2>
            <div className="space-y-2">
              <Label htmlFor="post-seo-title" className="text-[#F8FFE8]/90">
                SEO Title
              </Label>
              <Input
                id="post-seo-title"
                placeholder="Defaults to article title if left blank"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="post-seo-desc" className="text-[#F8FFE8]/90">
                SEO Description
              </Label>
              <Textarea
                id="post-seo-desc"
                rows={2}
                placeholder="Defaults to excerpt if left blank"
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="post-keywords" className="text-[#F8FFE8]/90">
                SEO Keywords (comma-separated)
              </Label>
              <Input
                id="post-keywords"
                placeholder="gtm strategy, b2b marketing india"
                value={keywordsText}
                onChange={(e) => setKeywordsText(e.target.value)}
                className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
              />
            </div>
          </div>

          <div className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#F8FFE8]">
              Article Bottom CTA Box
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="cta-heading" className="text-[#F8FFE8]/90">
                  CTA Heading *
                </Label>
                <Input
                  id="cta-heading"
                  required
                  value={ctaHeading}
                  onChange={(e) => setCtaHeading(e.target.value)}
                  className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8]"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="cta-desc" className="text-[#F8FFE8]/90">
                  CTA Description *
                </Label>
                <Textarea
                  id="cta-desc"
                  required
                  rows={2}
                  value={ctaDescription}
                  onChange={(e) => setCtaDescription(e.target.value)}
                  className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cta-btn-text" className="text-[#F8FFE8]/90">
                  Button Label *
                </Label>
                <Input
                  id="cta-btn-text"
                  required
                  value={ctaBtnText}
                  onChange={(e) => setCtaBtnText(e.target.value)}
                  className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cta-btn-link" className="text-[#F8FFE8]/90">
                  Button Link *
                </Label>
                <Input
                  id="cta-btn-link"
                  required
                  value={ctaBtnLink}
                  onChange={(e) => setCtaBtnLink(e.target.value)}
                  className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="lg:col-span-4 space-y-6">
          {/* Publishing Settings */}
          <div className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#F8FFE8]">Publishing</h2>

            <div className="space-y-2">
              <Label htmlFor="post-status" className="text-[#F8FFE8]/90">
                Status
              </Label>
              <select
                id="post-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as PostStatus)}
                className="w-full h-10 rounded-md border border-[#F8FFE8]/20 bg-[#173229] px-3 text-sm text-[#F8FFE8] focus:outline-none focus:ring-2 focus:ring-[#E2FEA5]"
              >
                <option value="DRAFT">DRAFT</option>
                <option value="SCHEDULED">SCHEDULED</option>
                <option value="PUBLISHED">PUBLISHED</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="post-published-at" className="text-[#F8FFE8]/90">
                Publish Date &amp; Time
              </Label>
              <Input
                id="post-published-at"
                type="datetime-local"
                value={publishedAtLocal}
                onChange={(e) => setPublishedAtLocal(e.target.value)}
                className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="post-category" className="text-[#F8FFE8]/90">
                Category *
              </Label>
              <select
                id="post-category"
                required
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full h-10 rounded-md border border-[#F8FFE8]/20 bg-[#173229] px-3 text-sm text-[#F8FFE8] focus:outline-none focus:ring-2 focus:ring-[#E2FEA5]"
              >
                <option value="" disabled>
                  Select category...
                </option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="post-author" className="text-[#F8FFE8]/90">
                  Author *
                </Label>
                <button
                  type="button"
                  onClick={() => setShowNewAuthor((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-xs text-[#E2FEA5] hover:underline"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  {showNewAuthor ? "Cancel" : "Add Author"}
                </button>
              </div>
              <select
                id="post-author"
                required
                value={authorId}
                onChange={(e) => setAuthorId(e.target.value)}
                className="w-full h-10 rounded-md border border-[#F8FFE8]/20 bg-[#173229] px-3 text-sm text-[#F8FFE8] focus:outline-none focus:ring-2 focus:ring-[#E2FEA5]"
              >
                <option value="" disabled>
                  Select author...
                </option>
                {authors.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.role})
                  </option>
                ))}
              </select>

              {showNewAuthor && (
                <div className="mt-3 p-3 rounded-lg border border-[#F8FFE8]/15 bg-[#173229] space-y-2.5">
                  <Input
                    placeholder="Author full name"
                    value={newAuthorName}
                    onChange={(e) => setNewAuthorName(e.target.value)}
                    className="h-8 text-xs bg-[#122720] border-[#F8FFE8]/20 text-[#F8FFE8]"
                  />
                  <Input
                    placeholder="Role (e.g. Growth Strategist)"
                    value={newAuthorRole}
                    onChange={(e) => setNewAuthorRole(e.target.value)}
                    className="h-8 text-xs bg-[#122720] border-[#F8FFE8]/20 text-[#F8FFE8]"
                  />
                  <Button
                    type="button"
                    size="sm"
                    disabled={creatingAuthor}
                    onClick={handleCreateAuthor}
                    className="w-full h-8 text-xs bg-[#E2FEA5] text-[#173229] hover:bg-[#d5f88c]"
                  >
                    {creatingAuthor ? "Adding..." : "Save Author"}
                  </Button>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="post-read-time" className="text-[#F8FFE8]/90">
                Read Time
              </Label>
              <Input
                id="post-read-time"
                placeholder="Auto-calculated if left blank (e.g. 6 min read)"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="post-tags" className="text-[#F8FFE8]/90">
                Tags (comma-separated)
              </Label>
              <Input
                id="post-tags"
                placeholder="SEO, Content, Strategy"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
              />
            </div>
          </div>

          {/* Cover Image */}
          <div className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#F8FFE8]">Cover Image</h2>

            {imageUrl ? (
              <div className="rounded-lg overflow-hidden border border-[#F8FFE8]/15 bg-[#173229]">
                <img
                  src={resolveMediaUrl(imageUrl)}
                  alt={imageAlt || title || "Cover preview"}
                  className="w-full h-44 object-cover"
                />
              </div>
            ) : (
              <div className="h-36 rounded-lg border border-dashed border-[#F8FFE8]/25 bg-[#173229]/60 flex items-center justify-center text-xs text-[#F8FFE8]/50">
                No cover image selected
              </div>
            )}

            <label className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-lg border border-[#F8FFE8]/25 bg-[#173229] hover:bg-[#253e35] text-sm font-medium text-[#F8FFE8] cursor-pointer transition-colors">
              {uploading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#E2FEA5]" />
                  <span>Uploading to S3/R2...</span>
                </>
              ) : (
                <>
                  <ImagePlus className="h-4 w-4 text-[#E2FEA5]" />
                  <span>Upload Image (PNG/JPG/WebP)</span>
                </>
              )}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>

            <div className="space-y-2">
              <Label htmlFor="post-image-url" className="text-[#F8FFE8]/90">
                Image URL *
              </Label>
              <Input
                id="post-image-url"
                required
                placeholder="https://cdn.theeyelevelstudio.com/blog/..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40 text-xs"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="post-image-alt" className="text-[#F8FFE8]/90">
                Image Alt Text
              </Label>
              <Input
                id="post-image-alt"
                placeholder="Descriptive alt text for accessibility"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40 text-xs"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
