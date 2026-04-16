import { createClient } from "@/lib/supabase/server";
import { StatCard } from "@/components/admin/stat-card";
import {
  Code,
  Briefcase,
  FolderOpen,
  PenSquare,
  Quote,
  GitBranch,
  Trophy,
  MessageSquare,
} from "lucide-react";

async function getCounts() {
  const supabase = await createClient();

  const [skills, experience, projects, posts, testimonials, contributions, achievements, messages] =
    await Promise.all([
      supabase.from("skills").select("*", { count: "exact", head: true }),
      supabase.from("experience").select("*", { count: "exact", head: true }),
      supabase.from("projects").select("*", { count: "exact", head: true }),
      supabase.from("blog_posts").select("*", { count: "exact", head: true }),
      supabase.from("testimonials").select("*", { count: "exact", head: true }),
      supabase.from("open_source_contributions").select("*", { count: "exact", head: true }),
      supabase.from("achievements").select("*", { count: "exact", head: true }),
      supabase
        .from("contact_messages")
        .select("*", { count: "exact", head: true })
        .eq("is_read", false),
    ]);

  return {
    skills: skills.count ?? 0,
    experience: experience.count ?? 0,
    projects: projects.count ?? 0,
    posts: posts.count ?? 0,
    testimonials: testimonials.count ?? 0,
    contributions: contributions.count ?? 0,
    achievements: achievements.count ?? 0,
    unreadMessages: messages.count ?? 0,
  };
}

export default async function AdminDashboardPage() {
  const counts = await getCounts();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Welcome back</h2>
        <p className="text-muted-foreground">
          Here is an overview of your portfolio content.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Skills"
          count={counts.skills}
          href="/admin/skills"
          icon={Code}
        />
        <StatCard
          label="Experience"
          count={counts.experience}
          href="/admin/experience"
          icon={Briefcase}
        />
        <StatCard
          label="Projects"
          count={counts.projects}
          href="/admin/projects"
          icon={FolderOpen}
        />
        <StatCard
          label="Blog Posts"
          count={counts.posts}
          href="/admin/blog"
          icon={PenSquare}
        />
        <StatCard
          label="Testimonials"
          count={counts.testimonials}
          href="/admin/testimonials"
          icon={Quote}
        />
        <StatCard
          label="Open Source"
          count={counts.contributions}
          href="/admin/open-source"
          icon={GitBranch}
        />
        <StatCard
          label="Achievements"
          count={counts.achievements}
          href="/admin/achievements"
          icon={Trophy}
        />
        <StatCard
          label="Unread Messages"
          count={counts.unreadMessages}
          href="/admin/messages"
          icon={MessageSquare}
        />
      </div>
    </div>
  );
}
