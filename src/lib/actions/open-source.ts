"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createContribution(formData: FormData) {
  try {
    const supabase = await createClient();

    const contribution = {
      project_name: formData.get("project_name") as string,
      project_url: formData.get("project_url") as string | null,
      description: formData.get("description") as string | null,
      contribution_type: formData.get("contribution_type") as string | null,
      stars: formData.get("stars") ? Number(formData.get("stars")) : null,
      language: formData.get("language") as string | null,
      is_visible: formData.get("is_visible") !== "false",
      display_order: formData.get("display_order")
        ? Number(formData.get("display_order"))
        : 0,
    };

    const { error } = await supabase
      .from("open_source_contributions")
      .insert(contribution);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/open-source");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function updateContribution(id: string, formData: FormData) {
  try {
    const supabase = await createClient();

    const updates = {
      project_name: formData.get("project_name") as string,
      project_url: formData.get("project_url") as string | null,
      description: formData.get("description") as string | null,
      contribution_type: formData.get("contribution_type") as string | null,
      stars: formData.get("stars") ? Number(formData.get("stars")) : null,
      language: formData.get("language") as string | null,
      is_visible: formData.get("is_visible") !== "false",
      display_order: formData.get("display_order")
        ? Number(formData.get("display_order"))
        : 0,
    };

    const { error } = await supabase
      .from("open_source_contributions")
      .update(updates)
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/open-source");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}

export async function deleteContribution(id: string) {
  try {
    const supabase = await createClient();

    const { error } = await supabase
      .from("open_source_contributions")
      .delete()
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/open-source");

    return { success: true };
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}
