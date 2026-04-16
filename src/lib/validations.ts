import { z } from "zod";

// ── Profile ──────────────────────────────────────────────────────────────────
export const profileSchema = z.object({
  full_name: z.string().min(1, "Full name is required"),
  title: z.string().nullable().optional(),
  tagline: z.string().nullable().optional(),
  bio: z.string().nullable().optional(),
  avatar_url: z.string().url("Must be a valid URL").nullable().optional(),
  resume_url: z.string().url("Must be a valid URL").nullable().optional(),
  email: z.string().email("Must be a valid email").nullable().optional(),
  location: z.string().nullable().optional(),
  github_url: z.string().url("Must be a valid URL").nullable().optional(),
  linkedin_url: z.string().url("Must be a valid URL").nullable().optional(),
  twitter_url: z.string().url("Must be a valid URL").nullable().optional(),
  website_url: z.string().url("Must be a valid URL").nullable().optional(),
  years_of_experience: z.coerce.number().int().nonnegative().nullable().optional(),
  available_for_hire: z.boolean().default(false),
  meta_title: z.string().nullable().optional(),
  meta_description: z.string().nullable().optional(),
});

export type ProfileFormData = z.infer<typeof profileSchema>;

// ── Skills ───────────────────────────────────────────────────────────────────
export const skillSchema = z.object({
  name: z.string().min(1, "Skill name is required"),
  category: z.string().min(1, "Category is required"),
  icon_name: z.string().nullable().optional(),
  proficiency: z.coerce
    .number()
    .int()
    .min(1, "Proficiency must be at least 1")
    .max(100, "Proficiency must be at most 100")
    .nullable()
    .optional(),
  display_order: z.coerce.number().int().nonnegative().default(0),
  is_featured: z.boolean().default(false),
});

export type SkillFormData = z.infer<typeof skillSchema>;

// ── Experience ───────────────────────────────────────────────────────────────
export const experienceSchema = z.object({
  company_name: z.string().min(1, "Company name is required"),
  company_url: z.string().url("Must be a valid URL").nullable().optional(),
  company_logo_url: z.string().url("Must be a valid URL").nullable().optional(),
  role: z.string().min(1, "Role is required"),
  location: z.string().nullable().optional(),
  start_date: z.string().min(1, "Start date is required"),
  end_date: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  technologies: z.array(z.string()).nullable().optional(),
  display_order: z.coerce.number().int().nonnegative().default(0),
  is_visible: z.boolean().default(true),
});

export type ExperienceFormData = z.infer<typeof experienceSchema>;

// ── Projects ─────────────────────────────────────────────────────────────────
export const projectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be URL-friendly (lowercase, hyphens only)"),
  description: z.string().nullable().optional(),
  long_description: z.string().nullable().optional(),
  thumbnail_url: z.string().url("Must be a valid URL").nullable().optional(),
  live_url: z.string().url("Must be a valid URL").nullable().optional(),
  github_url: z.string().url("Must be a valid URL").nullable().optional(),
  technologies: z.array(z.string()).nullable().optional(),
  category: z.string().nullable().optional(),
  metrics: z.string().nullable().optional(),
  is_featured: z.boolean().default(false),
  is_visible: z.boolean().default(true),
  display_order: z.coerce.number().int().nonnegative().default(0),
});

export type ProjectFormData = z.infer<typeof projectSchema>;

// ── Blog Posts ───────────────────────────────────────────────────────────────
export const blogPostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be URL-friendly (lowercase, hyphens only)"),
  excerpt: z.string().nullable().optional(),
  content: z.string().min(1, "Content is required"),
  cover_image_url: z.string().url("Must be a valid URL").nullable().optional(),
  tags: z.array(z.string()).nullable().optional(),
  is_published: z.boolean().default(false),
  published_at: z.string().nullable().optional(),
  reading_time_minutes: z.coerce.number().int().nonnegative().nullable().optional(),
});

export type BlogPostFormData = z.infer<typeof blogPostSchema>;

// ── Testimonials ─────────────────────────────────────────────────────────────
export const testimonialSchema = z.object({
  author_name: z.string().min(1, "Author name is required"),
  author_role: z.string().nullable().optional(),
  author_company: z.string().nullable().optional(),
  author_avatar_url: z.string().url("Must be a valid URL").nullable().optional(),
  author_linkedin_url: z.string().url("Must be a valid URL").nullable().optional(),
  content: z.string().min(10, "Testimonial must be at least 10 characters"),
  rating: z.coerce
    .number()
    .int()
    .min(1, "Rating must be at least 1")
    .max(5, "Rating must be at most 5")
    .nullable()
    .optional(),
  is_featured: z.boolean().default(false),
  is_visible: z.boolean().default(true),
  display_order: z.coerce.number().int().nonnegative().default(0),
});

export type TestimonialFormData = z.infer<typeof testimonialSchema>;

// ── Open Source Contributions ────────────────────────────────────────────────
export const openSourceSchema = z.object({
  project_name: z.string().min(1, "Project name is required"),
  project_url: z.string().url("Must be a valid URL").nullable().optional(),
  description: z.string().nullable().optional(),
  contribution_type: z.string().nullable().optional(),
  stars: z.coerce.number().int().nonnegative().nullable().optional(),
  language: z.string().nullable().optional(),
  is_visible: z.boolean().default(true),
  display_order: z.coerce.number().int().nonnegative().default(0),
});

export type OpenSourceFormData = z.infer<typeof openSourceSchema>;

// ── Achievements ─────────────────────────────────────────────────────────────
export const achievementSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().nullable().optional(),
  icon_name: z.string().nullable().optional(),
  date: z.string().nullable().optional(),
  url: z.string().url("Must be a valid URL").nullable().optional(),
  category: z.string().nullable().optional(),
  is_visible: z.boolean().default(true),
  display_order: z.coerce.number().int().nonnegative().default(0),
});

export type AchievementFormData = z.infer<typeof achievementSchema>;

// ── Contact Messages ─────────────────────────────────────────────────────────
export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Must be a valid email address"),
  subject: z.string().nullable().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
