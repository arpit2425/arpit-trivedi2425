import { createClient } from "@/lib/supabase/server";

export async function getExperience() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("experience")
    .select("*")
    .eq("is_visible", true)
    .order("start_date", { ascending: false });
  return data ?? [];
}

export async function getExperienceById(id: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("experience")
    .select("*")
    .eq("id", id)
    .single();
  return data;
}

export async function getAllExperience() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("experience")
    .select("*")
    .order("start_date", { ascending: false });
  return data ?? [];
}
