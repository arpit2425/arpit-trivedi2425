"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function createProject(formData: FormData) {
  try {
    const supabase = await createClient();

    const title = formData.get("title") as string;
    const technologiesRaw = formData.get("technologies") as string;
    const technologies = technologiesRaw
      ? technologiesRaw
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

    const project = {
      title,
      slug: generateSlug(title),
      description: formData.get("description") as string | null,
      long_description: formData.get("long_description") as string | null,
      thumbnail_url: formData.get("thumbnail_url") as string | null,
      live_url: formData.get("live_url") as string | null,
      github_url: formData.get("github_url") as string | null,
      technologies,
      category: formData.get("category") as string | null,
      metrics: formData.get("metrics") as string | null,
      is_featured: formData.get("is_featured") === "true",
      is_visible: formData.get("is_visible") !== "false",
      display_order: formData.get("display_order")
        ? Number(formData.get("display_order"))
        : 0,
    };

    const { error } = await supabase.from("projects").insert(project);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/projects");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function updateProject(id: string, formData: FormData) {
  try {
    const supabase = await createClient();

    const title = formData.get("title") as string;
    const technologiesRaw = formData.get("technologies") as string;
    const technologies = technologiesRaw
      ? technologiesRaw
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

    const updates = {
      title,
      slug: generateSlug(title),
      description: formData.get("description") as string | null,
      long_description: formData.get("long_description") as string | null,
      thumbnail_url: formData.get("thumbnail_url") as string | null,
      live_url: formData.get("live_url") as string | null,
      github_url: formData.get("github_url") as string | null,
      technologies,
      category: formData.get("category") as string | null,
      metrics: formData.get("metrics") as string | null,
      is_featured: formData.get("is_featured") === "true",
      is_visible: formData.get("is_visible") !== "false",
      display_order: formData.get("display_order")
        ? Number(formData.get("display_order"))
        : 0,
    };

    const { error } = await supabase
      .from("projects")
      .update(updates)
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/projects");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function deleteProject(id: string) {
  try {
    const supabase = await createClient();

    const { error } = await supabase.from("projects").delete().eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/projects");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}
