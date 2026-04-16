"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createTestimonial(formData: FormData) {
  try {
    const supabase = await createClient();

    const testimonial = {
      author_name: formData.get("author_name") as string,
      author_role: formData.get("author_role") as string | null,
      author_company: formData.get("author_company") as string | null,
      author_avatar_url: formData.get("author_avatar_url") as string | null,
      author_linkedin_url: formData.get("author_linkedin_url") as string | null,
      content: formData.get("content") as string,
      rating: formData.get("rating") ? Number(formData.get("rating")) : null,
      is_featured: formData.get("is_featured") === "true",
      is_visible: formData.get("is_visible") !== "false",
      display_order: formData.get("display_order")
        ? Number(formData.get("display_order"))
        : 0,
    };

    const { error } = await supabase.from("testimonials").insert(testimonial);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/testimonials");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function updateTestimonial(id: string, formData: FormData) {
  try {
    const supabase = await createClient();

    const updates = {
      author_name: formData.get("author_name") as string,
      author_role: formData.get("author_role") as string | null,
      author_company: formData.get("author_company") as string | null,
      author_avatar_url: formData.get("author_avatar_url") as string | null,
      author_linkedin_url: formData.get("author_linkedin_url") as string | null,
      content: formData.get("content") as string,
      rating: formData.get("rating") ? Number(formData.get("rating")) : null,
      is_featured: formData.get("is_featured") === "true",
      is_visible: formData.get("is_visible") !== "false",
      display_order: formData.get("display_order")
        ? Number(formData.get("display_order"))
        : 0,
    };

    const { error } = await supabase
      .from("testimonials")
      .update(updates)
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/testimonials");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function deleteTestimonial(id: string) {
  try {
    const supabase = await createClient();

    const { error } = await supabase
      .from("testimonials")
      .delete()
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/testimonials");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}
