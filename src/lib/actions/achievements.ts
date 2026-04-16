"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createAchievement(formData: FormData) {
  try {
    const supabase = await createClient();

    const achievement = {
      title: formData.get("title") as string,
      description: formData.get("description") as string | null,
      icon_name: formData.get("icon_name") as string | null,
      date: (formData.get("date") as string) || null,
      url: formData.get("url") as string | null,
      category: formData.get("category") as string | null,
      is_visible: formData.get("is_visible") !== "false",
      display_order: formData.get("display_order")
        ? Number(formData.get("display_order"))
        : 0,
    };

    const { error } = await supabase.from("achievements").insert(achievement);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/achievements");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function updateAchievement(id: string, formData: FormData) {
  try {
    const supabase = await createClient();

    const updates = {
      title: formData.get("title") as string,
      description: formData.get("description") as string | null,
      icon_name: formData.get("icon_name") as string | null,
      date: (formData.get("date") as string) || null,
      url: formData.get("url") as string | null,
      category: formData.get("category") as string | null,
      is_visible: formData.get("is_visible") !== "false",
      display_order: formData.get("display_order")
        ? Number(formData.get("display_order"))
        : 0,
    };

    const { error } = await supabase
      .from("achievements")
      .update(updates)
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/achievements");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function deleteAchievement(id: string) {
  try {
    const supabase = await createClient();

    const { error } = await supabase
      .from("achievements")
      .delete()
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/achievements");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}
