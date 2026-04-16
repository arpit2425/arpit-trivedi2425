import { getPostById } from "@/lib/queries/blog";
import { BlogEditorForm } from "@/components/admin/blog-editor-form";

export default async function AdminBlogEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const isNew = id === "new";
  const post = isNew ? null : await getPostById(id);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">
          {isNew ? "New Post" : "Edit Post"}
        </h2>
        <p className="text-muted-foreground">
          {isNew
            ? "Create a new blog post."
            : "Update your blog post content and settings."}
        </p>
      </div>

      <BlogEditorForm post={post} />
    </div>
  );
}
