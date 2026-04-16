import { createClient } from "@/lib/supabase/server";

export async function getProfile() {
  const supabase = await createClient();
  const { data } = await supabase.from("profile").select("*").single();
  return data;
}
