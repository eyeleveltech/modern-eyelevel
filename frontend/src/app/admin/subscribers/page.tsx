"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Download, Loader2, Mail, Search } from "lucide-react";
import { toast } from "sonner";
import {
  NewsletterSubscriberDTO,
  fetchAdminSubscribers,
  formatBlogDate,
} from "@/lib/blogApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AdminSubscribersPage() {
  const [subscribers, setSubscribers] = useState<NewsletterSubscriberDTO[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  const loadSubscribers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAdminSubscribers();
      setSubscribers(data.subscribers);
      setTotal(data.total);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load subscribers");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSubscribers();
  }, [loadSubscribers]);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return subscribers;
    return subscribers.filter(
      (s) =>
        s.email.toLowerCase().includes(q) || s.source.toLowerCase().includes(q)
    );
  }, [subscribers, filter]);

  function handleExportCsv() {
    const header = "email,source,createdAt\n";
    const rows = filtered
      .map((s) =>
        [s.email, s.source, s.createdAt]
          .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `eyelevel-subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#F8FFE8]">Newsletter Subscribers</h1>
          <p className="text-sm text-[#F8FFE8]/65">
            {total} total {total === 1 ? "subscriber" : "subscribers"}
          </p>
        </div>

        <Button
          type="button"
          onClick={handleExportCsv}
          disabled={filtered.length === 0}
          className="bg-[#E2FEA5] text-[#173229] hover:bg-[#d5f88c] font-semibold"
        >
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="h-4 w-4 text-[#F8FFE8]/45 absolute left-3 top-1/2 -translate-y-1/2" />
        <Input
          placeholder="Filter by email or source..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="pl-9 bg-[#122720] border-[#F8FFE8]/15 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
        />
      </div>

      <div className="rounded-xl border border-[#F8FFE8]/15 bg-[#122720] overflow-hidden">
        {loading ? (
          <div className="py-16 flex items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#E2FEA5]" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-[#F8FFE8]/70">
            <Mail className="h-8 w-8 mx-auto mb-2 opacity-60" />
            <p>No subscribers yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#F8FFE8]/15 text-xs uppercase tracking-wider text-[#F8FFE8]/55">
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Source</th>
                  <th className="py-3.5 px-4">Subscribed On</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F8FFE8]/10 text-sm">
                {filtered.map((sub) => (
                  <tr key={sub.id} className="hover:bg-[#173229]/50 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-[#F8FFE8]">
                      {sub.email}
                    </td>
                    <td className="py-3.5 px-4 text-[#F8FFE8]/75">{sub.source}</td>
                    <td className="py-3.5 px-4 text-[#F8FFE8]/75">
                      {formatBlogDate(sub.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
