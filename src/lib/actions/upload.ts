"use server";

import { createClient } from "@/lib/supabase/server";

export async function uploadImage(formData: FormData) {
  try {
    const supabase = await createClient();

    const file = formData.get("file") as File;
    if (!file) {
      return { error: "No file provided" };
    }

    const folder = (formData.get("folder") as string) || "images";

    // Generate a unique filename to prevent collisions
    const ext = file.name.split(".").pop();
    const filename = `${folder}/${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("portfolio-assets")
      .upload(filename, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      return { error: uploadError.message };
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("portfolio-assets").getPublicUrl(filename);

    return { url: publicUrl };
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : "An unexpected error occurred",
    };
  }
}
