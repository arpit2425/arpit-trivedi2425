import { createClient } from "@/lib/supabase/server";

export async function getMessages() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getUnreadCount() {
  const supabase = await createClient();
  const { count } = await supabase
    .from("contact_messages")
    .select("*", { count: "exact", head: true })
    .eq("is_read", false);
  return count ?? 0;
}
