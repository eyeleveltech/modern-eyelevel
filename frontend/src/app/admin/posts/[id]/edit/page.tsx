import { PostEditorForm } from "@/components/admin/PostEditorForm";

export default async function AdminEditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PostEditorForm mode="edit" postId={id} />;
}
