import { getSkills } from "@/lib/queries/skills";
import { SkillsClient } from "@/components/admin/skills-client";

export default async function AdminSkillsPage() {
  const skills = await getSkills();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Skills</h2>
        <p className="text-muted-foreground">
          Manage your technical skills and proficiencies.
        </p>
      </div>

      <SkillsClient skills={skills} />
    </div>
  );
}
