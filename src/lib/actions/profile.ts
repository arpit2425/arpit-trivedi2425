"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateProfile(formData: FormData) {
  try {
    const supabase = await createClient();

    const updates = {
      full_name: formData.get("full_name") as string,
      title: formData.get("title") as string | null,
      tagline: formData.get("tagline") as string | null,
      bio: formData.get("bio") as string | null,
      avatar_url: formData.get("avatar_url") as string | null,
      resume_url: formData.get("resume_url") as string | null,
      email: formData.get("email") as string | null,
      location: formData.get("location") as string | null,
      github_url: formData.get("github_url") as string | null,
      linkedin_url: formData.get("linkedin_url") as string | null,
      twitter_url: formData.get("twitter_url") as string | null,
      website_url: formData.get("website_url") as string | null,
      years_of_experience: formData.get("years_of_experience")
        ? Number(formData.get("years_of_experience"))
        : null,
      available_for_hire: formData.get("available_for_hire") === "true",
      meta_title: formData.get("meta_title") as string | null,
      meta_description: formData.get("meta_description") as string | null,
    };

    // Update the single profile row (use the first row's id)
    const { data: existing } = await supabase
      .from("profile")
      .select("id")
      .single();

    if (!existing) {
      return { success: false, error: "Profile not found" };
    }

    const { error } = await supabase
      .from("profile")
      .update(updates)
      .eq("id", existing.id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/profile");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}
