"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createExperience(formData: FormData) {
  try {
    const supabase = await createClient();

    const technologiesRaw = formData.get("technologies") as string;
    const technologies = technologiesRaw
      ? technologiesRaw
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

    const experience = {
      company_name: formData.get("company_name") as string,
      company_url: formData.get("company_url") as string | null,
      company_logo_url: formData.get("company_logo_url") as string | null,
      role: formData.get("role") as string,
      location: formData.get("location") as string | null,
      start_date: formData.get("start_date") as string,
      end_date: (formData.get("end_date") as string) || null,
      description: formData.get("description") as string | null,
      technologies,
      display_order: formData.get("display_order")
        ? Number(formData.get("display_order"))
        : 0,
      is_visible: formData.get("is_visible") !== "false",
    };

    const { error } = await supabase.from("experience").insert(experience);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/experience");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function updateExperience(id: string, formData: FormData) {
  try {
    const supabase = await createClient();

    const technologiesRaw = formData.get("technologies") as string;
    const technologies = technologiesRaw
      ? technologiesRaw
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

    const updates = {
      company_name: formData.get("company_name") as string,
      company_url: formData.get("company_url") as string | null,
      company_logo_url: formData.get("company_logo_url") as string | null,
      role: formData.get("role") as string,
      location: formData.get("location") as string | null,
      start_date: formData.get("start_date") as string,
      end_date: (formData.get("end_date") as string) || null,
      description: formData.get("description") as string | null,
      technologies,
      display_order: formData.get("display_order")
        ? Number(formData.get("display_order"))
        : 0,
      is_visible: formData.get("is_visible") !== "false",
    };

    const { error } = await supabase
      .from("experience")
      .update(updates)
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/experience");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function deleteExperience(id: string) {
  try {
    const supabase = await createClient();

    const { error } = await supabase
      .from("experience")
      .delete()
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/experience");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}
