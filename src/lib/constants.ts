export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
] as const;

export const SOCIAL_LINKS = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  email: "mailto:arpittrivedi2425@gmail.com",
} as const;

export const SITE_CONFIG = {
  name: "Arpit Trivedi",
  title: "Arpit Trivedi | Senior Software Engineer",
  description:
    "Senior Software Engineer specializing in building scalable distributed systems, microservices, and blockchain applications.",
  url: "https://arpittrivedi.dev",
} as const;

export const ADMIN_NAV_LINKS = [
  { label: "Dashboard", href: "/admin", icon: "LayoutDashboard" },
  { label: "Profile", href: "/admin/profile", icon: "User" },
  { label: "Skills", href: "/admin/skills", icon: "Code" },
  { label: "Experience", href: "/admin/experience", icon: "Briefcase" },
  { label: "Projects", href: "/admin/projects", icon: "FolderOpen" },
  { label: "Blog", href: "/admin/blog", icon: "PenSquare" },
  { label: "Testimonials", href: "/admin/testimonials", icon: "Quote" },
  { label: "Open Source", href: "/admin/open-source", icon: "GitBranch" },
  { label: "Achievements", href: "/admin/achievements", icon: "Trophy" },
  { label: "Messages", href: "/admin/messages", icon: "MessageSquare" },
] as const;
