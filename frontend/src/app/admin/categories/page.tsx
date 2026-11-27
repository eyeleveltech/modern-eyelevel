"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Plus, Trash2, Loader2, FolderOpen } from "lucide-react";
import { toast } from "sonner";
import {
  BlogCategoryDTO,
  createAdminCategory,
  deleteAdminCategory,
  fetchAdminCategories,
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

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<BlogCategoryDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [keywordsText, setKeywordsText] = useState("");

  const loadCategories = useCallback(async () => {
    setLoading(true);
    try {
      const list = await fetchAdminCategories();
      setCategories(list);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load categories");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Category name is required");
      return;
    }

    setCreating(true);
    try {
      const keywords = keywordsText
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean);

      await createAdminCategory({
        name: name.trim(),
        slug: slug.trim() || undefined,
        seoTitle: seoTitle.trim() || undefined,
        seoDescription: seoDescription.trim() || undefined,
        keywords,
      });

      toast.success("Category created");
      setName("");
      setSlug("");
      setSlugEdited(false);
      setSeoTitle("");
      setSeoDescription("");
      setKeywordsText("");
      await loadCategories();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to create category");
    } finally {
      setCreating(false);
    }
  }

  async function handleDelete(category: BlogCategoryDTO) {
    if ((category.postCount ?? 0) > 0) {
      toast.error(
        `Cannot delete "${category.name}" while ${category.postCount} post(s) use it.`
      );
      return;
    }

    const confirmed = window.confirm(`Delete category "${category.name}"?`);
    if (!confirmed) return;

    setDeletingId(category.id);
    try {
      await deleteAdminCategory(category.id);
      toast.success("Category deleted");
      await loadCategories();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete category");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#F8FFE8]">Categories</h1>
        <p className="text-sm text-[#F8FFE8]/65">
          Manage blog categories and their archive SEO metadata
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleCreate}
          className="lg:col-span-5 rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-6 space-y-4"
        >
          <h2 className="text-lg font-semibold text-[#F8FFE8]">Add Category</h2>

          <div className="space-y-2">
            <Label htmlFor="cat-name" className="text-[#F8FFE8]/90">
              Name *
            </Label>
            <Input
              id="cat-name"
              required
              placeholder="e.g. Performance Marketing"
              value={name}
              onChange={(e) => {
                const nextName = e.target.value;
                setName(nextName);
                if (!slugEdited) {
                  setSlug(slugify(nextName));
                }
              }}
              className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cat-slug" className="text-[#F8FFE8]/90">
              Slug
            </Label>
            <Input
              id="cat-slug"
              placeholder="performance-marketing"
              value={slug}
              onChange={(e) => {
                setSlugEdited(true);
                setSlug(slugify(e.target.value));
              }}
              className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cat-seo-title" className="text-[#F8FFE8]/90">
              SEO Title
            </Label>
            <Input
              id="cat-seo-title"
              placeholder="Optional custom archive title"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cat-seo-desc" className="text-[#F8FFE8]/90">
              SEO Description
            </Label>
            <Textarea
              id="cat-seo-desc"
              rows={3}
              placeholder="Optional archive meta description"
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cat-keywords" className="text-[#F8FFE8]/90">
              Keywords (comma-separated)
            </Label>
            <Input
              id="cat-keywords"
              placeholder="paid ads, roas, growth marketing"
              value={keywordsText}
              onChange={(e) => setKeywordsText(e.target.value)}
              className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
            />
          </div>

          <Button
            type="submit"
            disabled={creating}
            className="w-full bg-[#E2FEA5] text-[#173229] hover:bg-[#d5f88c] font-semibold"
          >
            {creating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Plus className="mr-2 h-4 w-4" />
                Create Category
              </>
            )}
          </Button>
        </form>

        <div className="lg:col-span-7 rounded-xl border border-[#F8FFE8]/15 bg-[#122720] overflow-hidden">
          {loading ? (
            <div className="py-16 flex items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-[#E2FEA5]" />
            </div>
          ) : categories.length === 0 ? (
            <div className="py-16 text-center text-[#F8FFE8]/70">
              <FolderOpen className="h-8 w-8 mx-auto mb-2 opacity-60" />
              <p>No categories found.</p>
            </div>
          ) : (
            <div className="divide-y divide-[#F8FFE8]/10">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="p-4 flex items-center justify-between gap-4 hover:bg-[#173229]/50 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <p className="font-semibold text-[#F8FFE8] truncate">{cat.name}</p>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[#253e35] text-[#E2FEA5]">
                        {cat.postCount ?? 0} posts
                      </span>
                    </div>
                    <p className="text-xs text-[#F8FFE8]/55 truncate mt-0.5">
                      /blog/category/{cat.slug}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(cat)}
                    disabled={deletingId === cat.id || (cat.postCount ?? 0) > 0}
                    title={
                      (cat.postCount ?? 0) > 0
                        ? "Reassign posts before deleting this category"
                        : "Delete category"
                    }
                    className="p-2 rounded-lg text-[#F8FFE8]/70 hover:bg-red-500/20 hover:text-red-300 transition-colors disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#F8FFE8]/70"
                  >
                    {deletingId === cat.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
