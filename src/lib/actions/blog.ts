"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function calculateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export async function createPost(formData: FormData) {
  try {
    const supabase = await createClient();

    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const isPublished = formData.get("is_published") === "true";
    const tagsRaw = formData.get("tags") as string;
    const tags = tagsRaw
      ? tagsRaw
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

    const post = {
      title,
      slug: generateSlug(title),
      excerpt: formData.get("excerpt") as string | null,
      content,
      cover_image_url: formData.get("cover_image_url") as string | null,
      tags,
      is_published: isPublished,
      published_at: isPublished ? new Date().toISOString() : null,
      reading_time_minutes: calculateReadingTime(content),
    };

    const { error } = await supabase.from("blog_posts").insert(post);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/blog");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function updatePost(id: string, formData: FormData) {
  try {
    const supabase = await createClient();

    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const isPublished = formData.get("is_published") === "true";
    const tagsRaw = formData.get("tags") as string;
    const tags = tagsRaw
      ? tagsRaw
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

    // Fetch existing post to check if it was previously published
    const { data: existing } = await supabase
      .from("blog_posts")
      .select("is_published, published_at")
      .eq("id", id)
      .single();

    const updates = {
      title,
      slug: generateSlug(title),
      excerpt: formData.get("excerpt") as string | null,
      content,
      cover_image_url: formData.get("cover_image_url") as string | null,
      tags,
      is_published: isPublished,
      published_at:
        isPublished && !existing?.published_at
          ? new Date().toISOString()
          : existing?.published_at ?? null,
      reading_time_minutes: calculateReadingTime(content),
    };

    const { error } = await supabase
      .from("blog_posts")
      .update(updates)
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/blog");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function deletePost(id: string) {
  try {
    const supabase = await createClient();

    const { error } = await supabase
      .from("blog_posts")
      .delete()
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/blog");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function incrementViewCount(postId: string) {
  try {
    const supabase = await createClient();

    const { error } = await supabase.rpc("increment_view_count", {
      post_id: postId,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}
