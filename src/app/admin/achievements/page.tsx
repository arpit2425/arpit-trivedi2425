import { getAllAchievements } from "@/lib/queries/achievements";
import { AchievementsClient } from "@/components/admin/achievements-client";

export default async function AdminAchievementsPage() {
  const achievements = await getAllAchievements();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Achievements</h2>
        <p className="text-muted-foreground">
          Manage your awards, certifications, and achievements.
        </p>
      </div>

      <AchievementsClient achievements={achievements} />
    </div>
  );
}
