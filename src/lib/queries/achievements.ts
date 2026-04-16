import { createClient } from "@/lib/supabase/server";

export async function getAchievements() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("achievements")
    .select("*")
    .eq("is_visible", true)
    .order("display_order", { ascending: true });
  return data ?? [];
}

export async function getAchievementById(id: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("achievements")
    .select("*")
    .eq("id", id)
    .single();
  return data;
}

export async function getAllAchievements() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("achievements")
    .select("*")
    .order("display_order", { ascending: true });
  return data ?? [];
}
