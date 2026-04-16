import { createClient } from "@/lib/supabase/server";

export async function getOpenSourceContributions() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("open_source_contributions")
    .select("*")
    .eq("is_visible", true)
    .order("display_order", { ascending: true });
  return data ?? [];
}

export async function getContributionById(id: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("open_source_contributions")
    .select("*")
    .eq("id", id)
    .single();
  return data;
}

export async function getAllContributions() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("open_source_contributions")
    .select("*")
    .order("display_order", { ascending: true });
  return data ?? [];
}
