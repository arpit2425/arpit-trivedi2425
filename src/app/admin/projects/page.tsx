import { getAllProjects } from "@/lib/queries/projects";
import { ProjectsClient } from "@/components/admin/projects-client";

export default async function AdminProjectsPage() {
  const projects = await getAllProjects();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Projects</h2>
        <p className="text-muted-foreground">
          Manage your portfolio projects.
        </p>
      </div>

      <ProjectsClient projects={projects} />
    </div>
  );
}
