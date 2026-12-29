import { getClientApiBaseUrl } from "@/lib/blogApi";

export interface ChatKnowledgeDTO {
  id: string;
  title: string;
  content: string;
  isActive: boolean;
  updatedByName: string;
  createdAt: string;
  updatedAt: string;
}

export type ChatKnowledgeInput = Pick<ChatKnowledgeDTO, "title" | "content" | "isActive">;

async function request<T>(path: string, fallback: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${getClientApiBaseUrl()}/admin/chat-knowledge${path}`, {
    credentials: "include",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error || fallback);
  return data as T;
}

export const fetchChatKnowledge = () =>
  request<{ entries: ChatKnowledgeDTO[] }>("", "Could not load the chat knowledge").then((d) => d.entries);

export const createChatKnowledge = (input: ChatKnowledgeInput) =>
  request<{ entry: ChatKnowledgeDTO }>("", "Could not save this entry", {
    method: "POST",
    body: JSON.stringify(input),
  }).then((d) => d.entry);

export const updateChatKnowledge = (id: string, input: Partial<ChatKnowledgeInput>) =>
  request<{ entry: ChatKnowledgeDTO }>(`/${encodeURIComponent(id)}`, "Could not save this entry", {
    method: "PATCH",
    body: JSON.stringify(input),
  }).then((d) => d.entry);

export const deleteChatKnowledge = (id: string) =>
  request<{ success: true }>(`/${encodeURIComponent(id)}`, "Could not delete this entry", { method: "DELETE" });
