import { getAllExperience } from "@/lib/queries/experience";
import { ExperienceClient } from "@/components/admin/experience-client";

export default async function AdminExperiencePage() {
  const experience = await getAllExperience();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Experience</h2>
        <p className="text-muted-foreground">
          Manage your work experience entries.
        </p>
      </div>

      <ExperienceClient experience={experience} />
    </div>
  );
}
