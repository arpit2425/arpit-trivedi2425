"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createPost, updatePost } from "@/lib/actions/blog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Loader2Icon } from "lucide-react";
import type { BlogPost } from "@/lib/types/database";

interface BlogEditorFormProps {
  post: BlogPost | null;
}

export function BlogEditorForm({ post }: BlogEditorFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: post?.title ?? "",
    slug: post?.slug ?? "",
    excerpt: post?.excerpt ?? "",
    content: post?.content ?? "",
    cover_image_url: post?.cover_image_url ?? "",
    tags: post?.tags?.join(", ") ?? "",
    is_published: post?.is_published ?? false,
  });

  function generateSlug(title: string) {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  async function handleSave() {
    if (!form.title.trim() || !form.content.trim()) {
      toast.error("Title and content are required");
      return;
    }

    setSaving(true);
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("slug", form.slug || generateSlug(form.title));
    formData.append("excerpt", form.excerpt);
    formData.append("content", form.content);
    formData.append("cover_image_url", form.cover_image_url);
    formData.append("tags", form.tags);
    formData.append("is_published", String(form.is_published));

    const result = post
      ? await updatePost(post.id, formData)
      : await createPost(formData);

    setSaving(false);

    if (result.success) {
      toast.success(post ? "Post updated" : "Post created");
      router.push("/admin/blog");
      router.refresh();
    } else {
      toast.error(result.error ?? "Something went wrong");
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Post Details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="space-y-2">
            <Label>Title *</Label>
            <Input
              value={form.title}
              onChange={(e) => {
                const title = e.target.value;
                setForm({
                  ...form,
                  title,
                  slug: post ? form.slug : generateSlug(title),
                });
              }}
              placeholder="My awesome blog post"
            />
          </div>
          <div className="space-y-2">
            <Label>Slug</Label>
            <Input
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              placeholder="my-awesome-blog-post"
            />
          </div>
          <div className="space-y-2">
            <Label>Excerpt</Label>
            <Textarea
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              placeholder="A brief summary of the post..."
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Content *</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            rows={20}
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            placeholder="Write your post content here (Markdown supported)..."
            className="font-mono text-sm"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Cover Image URL</Label>
            <Input
              type="url"
              value={form.cover_image_url}
              onChange={(e) =>
                setForm({ ...form, cover_image_url: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Tags (comma-separated)</Label>
            <Input
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
              placeholder="react, typescript, nextjs"
            />
          </div>
          <div className="flex items-center gap-3">
            <Switch
              checked={form.is_published}
              onCheckedChange={(checked: boolean) =>
                setForm({ ...form, is_published: checked })
              }
            />
            <Label>Publish</Label>
          </div>
        </CardContent>
      </Card>

      <Separator />

      <div className="flex items-center justify-end gap-3">
        <Button variant="outline" onClick={() => router.push("/admin/blog")}>
          Cancel
        </Button>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? (
            <>
              <Loader2Icon className="size-4 animate-spin" />
              Saving...
            </>
          ) : post ? (
            "Update Post"
          ) : (
            "Create Post"
          )}
        </Button>
      </div>
    </div>
  );
}
