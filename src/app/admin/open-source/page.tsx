import { getAllContributions } from "@/lib/queries/open-source";
import { OpenSourceClient } from "@/components/admin/open-source-client";

export default async function AdminOpenSourcePage() {
  const contributions = await getAllContributions();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Open Source</h2>
        <p className="text-muted-foreground">
          Manage your open source contributions.
        </p>
      </div>

      <OpenSourceClient contributions={contributions} />
    </div>
  );
}
