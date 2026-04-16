import { createClient } from "@/lib/supabase/server";

export async function getTestimonials() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("testimonials")
    .select("*")
    .eq("is_visible", true)
    .order("display_order", { ascending: true });
  return data ?? [];
}

export async function getFeaturedTestimonials() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("testimonials")
    .select("*")
    .eq("is_visible", true)
    .eq("is_featured", true)
    .order("display_order", { ascending: true });
  return data ?? [];
}

export async function getTestimonialById(id: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("testimonials")
    .select("*")
    .eq("id", id)
    .single();
  return data;
}

export async function getAllTestimonials() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("testimonials")
    .select("*")
    .order("display_order", { ascending: true });
  return data ?? [];
}
