"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ExternalLink,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";
import {
  BlogPostSummaryDTO,
  PostStatus,
  deleteAdminPost,
  fetchAdminPosts,
  formatBlogDate,
} from "@/lib/blogApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const STATUS_BADGES: Record<PostStatus, string> = {
  PUBLISHED: "bg-[#E2FEA5]/20 text-[#E2FEA5] border-[#E2FEA5]/40",
  SCHEDULED: "bg-amber-400/15 text-amber-200 border-amber-300/35",
  DRAFT: "bg-[#F8FFE8]/10 text-[#F8FFE8]/75 border-[#F8FFE8]/25",
};

export default function AdminDashboardPage() {
  const [posts, setPosts] = useState<BlogPostSummaryDTO[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAdminPosts({
        search: searchQuery || undefined,
        status: statusFilter,
        page,
        limit: 12,
      });
      setPosts(data.items);
      setTotal(data.total);
      setTotalPages(Math.max(1, data.totalPages));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load posts");
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery, statusFilter]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      setSearchQuery(searchInput.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  async function handleDelete(post: BlogPostSummaryDTO) {
    const confirmed = window.confirm(
      `Delete "${post.title}" permanently? This cannot be undone.`
    );
    if (!confirmed) return;

    setDeletingId(post.id);
    try {
      await deleteAdminPost(post.id);
      toast.success("Post deleted");
      await loadPosts();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete post");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#F8FFE8]">Blog Posts</h1>
          <p className="text-sm text-[#F8FFE8]/65">
            {total} {total === 1 ? "article" : "articles"} in database
          </p>
        </div>

        <Button
          asChild
          className="bg-[#E2FEA5] text-[#173229] hover:bg-[#d5f88c] font-semibold"
        >
          <Link href="/admin/posts/new">
            <Plus className="mr-2 h-4 w-4" />
            New Post
          </Link>
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-[#F8FFE8]/45 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            placeholder="Search by title, slug, or excerpt..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="pl-9 bg-[#122720] border-[#F8FFE8]/15 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(["ALL", "PUBLISHED", "SCHEDULED", "DRAFT"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => {
                setPage(1);
                setStatusFilter(status);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                statusFilter === status
                  ? "bg-[#E2FEA5] text-[#173229] border-[#E2FEA5]"
                  : "bg-[#122720] text-[#F8FFE8]/75 border-[#F8FFE8]/15 hover:border-[#F8FFE8]/35"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] overflow-hidden">
        {loading ? (
          <div className="py-16 flex items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#E2FEA5]" />
          </div>
        ) : posts.length === 0 ? (
          <div className="py-16 text-center px-4">
            <p className="text-[#F8FFE8]/75 mb-4">No posts match your filters.</p>
            <Button
              asChild
              variant="outline"
              className="border-[#F8FFE8]/25 text-[#F8FFE8] hover:bg-[#253e35]"
            >
              <Link href="/admin/posts/new">Create your first post</Link>
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#F8FFE8]/15 text-xs uppercase tracking-wider text-[#F8FFE8]/55">
                  <th className="py-3.5 px-4">Title</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Author</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Publish Date</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F8FFE8]/10 text-sm">
                {posts.map((post) => (
                  <tr key={post.id} className="hover:bg-[#173229]/60 transition-colors">
                    <td className="py-3.5 px-4 max-w-xs">
                      <Link
                        href={`/admin/posts/${post.id}/edit`}
                        className="font-medium text-[#F8FFE8] hover:text-[#E2FEA5] line-clamp-1"
                      >
                        {post.title}
                      </Link>
                      <p className="text-xs text-[#F8FFE8]/50 truncate">/{post.slug}</p>
                    </td>
                    <td className="py-3.5 px-4 text-[#F8FFE8]/80 whitespace-nowrap">
                      {post.category.name}
                    </td>
                    <td className="py-3.5 px-4 text-[#F8FFE8]/80 whitespace-nowrap">
                      {post.author.name}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${STATUS_BADGES[post.status]}`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[#F8FFE8]/75 whitespace-nowrap">
                      {formatBlogDate(post.publishedAt)}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          href={`/admin/posts/${post.id}/edit`}
                          className="p-2 rounded-lg text-[#F8FFE8]/75 hover:bg-[#253e35] hover:text-[#E2FEA5] transition-colors"
                          title="Edit post"
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        {post.status === "PUBLISHED" && (
                          <Link
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            className="p-2 rounded-lg text-[#F8FFE8]/75 hover:bg-[#253e35] hover:text-[#E2FEA5] transition-colors"
                            title="View live post"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDelete(post)}
                          disabled={deletingId === post.id}
                          className="p-2 rounded-lg text-[#F8FFE8]/75 hover:bg-red-500/20 hover:text-red-300 transition-colors disabled:opacity-50"
                          title="Delete post"
                        >
                          {deletingId === post.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-[#F8FFE8]/75">
          <p>
            Page {page} of {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="border-[#F8FFE8]/20 bg-[#122720] text-[#F8FFE8] hover:bg-[#253e35]"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Prev
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="border-[#F8FFE8]/20 bg-[#122720] text-[#F8FFE8] hover:bg-[#253e35]"
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
