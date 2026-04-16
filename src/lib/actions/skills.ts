"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createSkill(formData: FormData) {
  try {
    const supabase = await createClient();

    const skill = {
      name: formData.get("name") as string,
      category: formData.get("category") as string,
      icon_name: formData.get("icon_name") as string | null,
      proficiency: formData.get("proficiency")
        ? Number(formData.get("proficiency"))
        : null,
      display_order: formData.get("display_order")
        ? Number(formData.get("display_order"))
        : 0,
      is_featured: formData.get("is_featured") === "true",
    };

    const { error } = await supabase.from("skills").insert(skill);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/skills");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function updateSkill(id: string, formData: FormData) {
  try {
    const supabase = await createClient();

    const updates = {
      name: formData.get("name") as string,
      category: formData.get("category") as string,
      icon_name: formData.get("icon_name") as string | null,
      proficiency: formData.get("proficiency")
        ? Number(formData.get("proficiency"))
        : null,
      display_order: formData.get("display_order")
        ? Number(formData.get("display_order"))
        : 0,
      is_featured: formData.get("is_featured") === "true",
    };

    const { error } = await supabase
      .from("skills")
      .update(updates)
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/skills");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function deleteSkill(id: string) {
  try {
    const supabase = await createClient();

    const { error } = await supabase.from("skills").delete().eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/skills");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}
