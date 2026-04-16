import { getProfile } from "@/lib/queries/profile";
import { ProfileForm } from "@/components/admin/profile-form";

export default async function AdminProfilePage() {
  const profile = await getProfile();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Profile</h2>
        <p className="text-muted-foreground">
          Manage your personal information and social links.
        </p>
      </div>

      <ProfileForm profile={profile} />
    </div>
  );
}
