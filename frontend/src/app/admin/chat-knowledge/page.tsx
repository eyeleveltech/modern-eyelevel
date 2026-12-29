"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { BookOpen, Loader2, Pencil, Plus, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  ChatKnowledgeDTO,
  createChatKnowledge,
  deleteChatKnowledge,
  fetchChatKnowledge,
  updateChatKnowledge,
} from "@/lib/chatKnowledgeApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const MAX_CONTENT = 10_000;
const FIELD_CLASS =
  "bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40";

const errorText = (err: unknown, fallback: string) => (err instanceof Error ? err.message : fallback);

export default function AdminChatKnowledgePage() {
  const [entries, setEntries] = useState<ChatKnowledgeDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [editing, setEditing] = useState<ChatKnowledgeDTO | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const titleRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    try {
      setEntries(await fetchChatKnowledge());
      setLoadError(null);
    } catch (err) {
      setLoadError(errorText(err, "Could not load the chat knowledge"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const hasUnsavedText = editing
    ? title !== editing.title || content !== editing.content
    : Boolean(title.trim() || content.trim());

  function openInForm(entry: ChatKnowledgeDTO | null) {
    if (hasUnsavedText && !window.confirm("Discard the text you haven't saved?")) return;
    fillForm(entry);
    if (entry) titleRef.current?.focus();
  }

  function fillForm(entry: ChatKnowledgeDTO | null) {
    setEditing(entry);
    setTitle(entry?.title ?? "");
    setContent(entry?.content ?? "");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await updateChatKnowledge(editing.id, { title, content });
      } else {
        await createChatKnowledge({ title, content, isActive: true });
      }
      toast.success(
        editing && !editing.isActive
          ? "Saved. Switch it on when the chat should use it."
          : "Saved. The chat will use it within a minute.",
      );
      fillForm(null);
      await load();
    } catch (err) {
      toast.error(errorText(err, "Could not save this entry"));
    } finally {
      setSaving(false);
    }
  }

  async function handleToggle(entry: ChatKnowledgeDTO, isActive: boolean) {
    setBusyId(entry.id);
    try {
      const saved = await updateChatKnowledge(entry.id, { isActive });
      setEntries((list) => list.map((e) => (e.id === saved.id ? saved : e)));
      setEditing((current) => (current?.id === saved.id ? { ...current, isActive } : current));
      toast.success(isActive ? "The chat will use this within a minute" : "The chat will stop using this within a minute");
    } catch (err) {
      toast.error(errorText(err, "Could not change this entry"));
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(entry: ChatKnowledgeDTO) {
    if (!window.confirm(`Delete "${entry.title}"? This can't be undone.`)) return;
    setBusyId(entry.id);
    try {
      await deleteChatKnowledge(entry.id);
      if (editing?.id === entry.id) fillForm(null);
      toast.success("Entry deleted");
      await load();
    } catch (err) {
      toast.error(errorText(err, "Could not delete this entry"));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#F8FFE8]">Chat Knowledge</h1>
        <p className="text-sm text-[#F8FFE8]/75 max-w-3xl">
          Teach the Growth Monster chat things that aren&apos;t on the website. If an entry
          disagrees with the website, the chat goes by the entry.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 rounded-xl border border-[#F8FFE8]/15 bg-[#122720] p-6 space-y-4"
        >
          <h2 className="text-lg font-semibold text-[#F8FFE8]">
            {editing ? "Edit Knowledge" : "Add Knowledge"}
          </h2>

          <div className="space-y-2">
            <Label htmlFor="knowledge-title" className="text-[#F8FFE8]/90">
              Topic or question *
            </Label>
            <Input
              id="knowledge-title"
              ref={titleRef}
              required
              minLength={3}
              maxLength={120}
              placeholder="e.g. Do you work with clients outside Chennai?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={FIELD_CLASS}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="knowledge-content" className="text-[#F8FFE8]/90">
              What the chat should know *
            </Label>
            <Textarea
              id="knowledge-content"
              required
              minLength={10}
              maxLength={MAX_CONTENT}
              rows={12}
              placeholder="Write the facts in plain English. The chat replies in the visitor's language."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              aria-describedby="knowledge-help"
              className={FIELD_CLASS}
            />
            <p className="text-xs text-[#F8FFE8]/70 text-right">
              {content.length.toLocaleString("en-IN")} / {MAX_CONTENT.toLocaleString("en-IN")}
            </p>
          </div>

          <p id="knowledge-help" className="text-sm text-[#F8FFE8]/75">
            Visitors can see anything you add, so leave out private details. The chat never gives
            prices, delivery times or promised results, even if you add them here.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button
              type="submit"
              disabled={saving}
              className="flex-1 bg-[#E2FEA5] text-[#173229] hover:bg-[#d5f88c] font-semibold"
            >
              {saving ? <Loader2 className="animate-spin" /> : editing ? <Save /> : <Plus />}
              {saving ? "Saving..." : editing ? "Save Changes" : "Add Knowledge"}
            </Button>
            {editing && (
              <Button
                type="button"
                variant="outline"
                disabled={saving}
                onClick={() => openInForm(null)}
                className="border-[#F8FFE8]/30 text-[#F8FFE8] hover:bg-[#253e35]"
              >
                Cancel
              </Button>
            )}
          </div>
        </form>

        <div className="lg:col-span-7 rounded-xl border border-[#F8FFE8]/15 bg-[#122720] overflow-hidden">
          {loading ? (
            <div className="py-16 flex items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-[#E2FEA5]" />
            </div>
          ) : loadError ? (
            <div className="py-16 px-6 text-center text-[#F8FFE8]/80 space-y-3">
              <p>{loadError}</p>
              <button type="button" onClick={load} className="underline text-[#E2FEA5]">
                Try again
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="py-16 px-6 text-center text-[#F8FFE8]/75">
              <BookOpen className="h-8 w-8 mx-auto mb-2 opacity-60" />
              <p>Nothing added yet. The chat is using the website text only.</p>
            </div>
          ) : (
            <ul className="divide-y divide-[#F8FFE8]/10">
              {entries.map((entry) => (
                <li
                  key={entry.id}
                  className={`p-4 flex items-start justify-between gap-4 ${
                    editing?.id === entry.id ? "bg-[#253e35]/60" : ""
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#F8FFE8] break-words">{entry.title}</p>
                    <p className="text-sm text-[#F8FFE8]/75 line-clamp-2 break-words mt-1">
                      {entry.content}
                    </p>
                    <p className="text-xs text-[#F8FFE8]/70 mt-2">
                      {entry.isActive ? "On" : "Off"} · Updated{" "}
                      {new Date(entry.updatedAt).toLocaleDateString("en-IN")} by {entry.updatedByName}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <Switch
                      checked={entry.isActive}
                      disabled={busyId === entry.id}
                      onCheckedChange={(checked) => handleToggle(entry, checked)}
                      aria-label={`Use "${entry.title}" in the chat`}
                      className="mr-1 data-[state=checked]:bg-[#E2FEA5] data-[state=unchecked]:bg-[#F8FFE8]/25 [&>span]:bg-[#173229]"
                    />
                    <button
                      type="button"
                      onClick={() => openInForm(entry)}
                      disabled={busyId === entry.id || saving}
                      aria-label={`Edit "${entry.title}"`}
                      className="p-2 rounded-lg text-[#F8FFE8]/75 hover:bg-[#253e35] hover:text-[#F8FFE8] transition-colors disabled:opacity-35"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(entry)}
                      disabled={busyId === entry.id || saving}
                      aria-label={`Delete "${entry.title}"`}
                      className="p-2 rounded-lg text-[#F8FFE8]/75 hover:bg-red-500/20 hover:text-red-300 transition-colors disabled:opacity-35"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
