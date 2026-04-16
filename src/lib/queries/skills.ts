import { createClient } from "@/lib/supabase/server";

export async function getSkills() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("skills")
    .select("*")
    .order("display_order", { ascending: true });
  return data ?? [];
}

export async function getSkill(id: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("skills")
    .select("*")
    .eq("id", id)
    .single();
  return data;
}

export async function getSkillsByCategory() {
  const skills = await getSkills();
  const grouped: Record<string, typeof skills> = {};
  for (const skill of skills) {
    if (!grouped[skill.category]) {
      grouped[skill.category] = [];
    }
    grouped[skill.category].push(skill);
  }
  return grouped;
}
