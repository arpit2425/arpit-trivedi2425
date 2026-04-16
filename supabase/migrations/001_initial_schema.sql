-- ============================================================================
-- Portfolio Database Schema
-- ============================================================================

-- ── Trigger function: auto-update updated_at ─────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- Tables
-- ============================================================================

-- ── Profile (singleton) ──────────────────────────────────────────────────────
CREATE TABLE profile (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name       text NOT NULL,
  title           text,
  tagline         text,
  bio             text,
  avatar_url      text,
  resume_url      text,
  email           text,
  location        text,
  github_url      text,
  linkedin_url    text,
  twitter_url     text,
  website_url     text,
  years_of_experience integer,
  available_for_hire  boolean NOT NULL DEFAULT false,
  meta_title      text,
  meta_description text,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER profile_updated_at
  BEFORE UPDATE ON profile
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Skills ───────────────────────────────────────────────────────────────────
CREATE TABLE skills (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name            text NOT NULL,
  category        text NOT NULL,
  icon_name       text,
  proficiency     integer CHECK (proficiency >= 0 AND proficiency <= 100),
  display_order   integer NOT NULL DEFAULT 0,
  is_featured     boolean NOT NULL DEFAULT false,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER skills_updated_at
  BEFORE UPDATE ON skills
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Experience ───────────────────────────────────────────────────────────────
CREATE TABLE experience (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name    text NOT NULL,
  company_url     text,
  company_logo_url text,
  role            text NOT NULL,
  location        text,
  start_date      date NOT NULL,
  end_date        date,
  description     text,
  technologies    text[],
  display_order   integer NOT NULL DEFAULT 0,
  is_visible      boolean NOT NULL DEFAULT true,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER experience_updated_at
  BEFORE UPDATE ON experience
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Projects ─────────────────────────────────────────────────────────────────
CREATE TABLE projects (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title           text NOT NULL,
  slug            text NOT NULL UNIQUE,
  description     text,
  long_description text,
  thumbnail_url   text,
  live_url        text,
  github_url      text,
  technologies    text[],
  category        text,
  metrics         text,
  is_featured     boolean NOT NULL DEFAULT false,
  is_visible      boolean NOT NULL DEFAULT true,
  display_order   integer NOT NULL DEFAULT 0,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Blog Posts ───────────────────────────────────────────────────────────────
CREATE TABLE blog_posts (
  id                    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title                 text NOT NULL,
  slug                  text NOT NULL UNIQUE,
  excerpt               text,
  content               text NOT NULL,
  cover_image_url       text,
  tags                  text[],
  is_published          boolean NOT NULL DEFAULT false,
  published_at          timestamptz,
  reading_time_minutes  integer,
  view_count            integer NOT NULL DEFAULT 0,
  created_at            timestamptz NOT NULL DEFAULT now(),
  updated_at            timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Testimonials ─────────────────────────────────────────────────────────────
CREATE TABLE testimonials (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name         text NOT NULL,
  author_role         text,
  author_company      text,
  author_avatar_url   text,
  author_linkedin_url text,
  content             text NOT NULL,
  rating              integer CHECK (rating >= 1 AND rating <= 5),
  is_featured         boolean NOT NULL DEFAULT false,
  is_visible          boolean NOT NULL DEFAULT true,
  display_order       integer NOT NULL DEFAULT 0,
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER testimonials_updated_at
  BEFORE UPDATE ON testimonials
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Open Source Contributions ────────────────────────────────────────────────
CREATE TABLE open_source_contributions (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_name      text NOT NULL,
  project_url       text,
  description       text,
  contribution_type text,
  stars             integer,
  language          text,
  is_visible        boolean NOT NULL DEFAULT true,
  display_order     integer NOT NULL DEFAULT 0,
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER open_source_contributions_updated_at
  BEFORE UPDATE ON open_source_contributions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Achievements ─────────────────────────────────────────────────────────────
CREATE TABLE achievements (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title           text NOT NULL,
  description     text,
  icon_name       text,
  date            date,
  url             text,
  category        text,
  is_visible      boolean NOT NULL DEFAULT true,
  display_order   integer NOT NULL DEFAULT 0,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER achievements_updated_at
  BEFORE UPDATE ON achievements
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Contact Messages ─────────────────────────────────────────────────────────
CREATE TABLE contact_messages (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  email       text NOT NULL,
  subject     text,
  message     text NOT NULL,
  is_read     boolean NOT NULL DEFAULT false,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- ============================================================================
-- Row Level Security
-- ============================================================================

ALTER TABLE profile                    ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills                     ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects                   ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials               ENABLE ROW LEVEL SECURITY;
ALTER TABLE open_source_contributions  ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements               ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages           ENABLE ROW LEVEL SECURITY;

-- ── Public read policies ─────────────────────────────────────────────────────
-- Profile is always public (singleton)
CREATE POLICY "Public can read profile"
  ON profile FOR SELECT
  TO anon, authenticated
  USING (true);

-- Skills are always public
CREATE POLICY "Public can read skills"
  ON skills FOR SELECT
  TO anon, authenticated
  USING (true);

-- Experience filtered by is_visible
CREATE POLICY "Public can read visible experience"
  ON experience FOR SELECT
  TO anon, authenticated
  USING (is_visible = true);

-- Projects filtered by is_visible
CREATE POLICY "Public can read visible projects"
  ON projects FOR SELECT
  TO anon, authenticated
  USING (is_visible = true);

-- Blog posts filtered by is_published
CREATE POLICY "Public can read published blog posts"
  ON blog_posts FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

-- Testimonials filtered by is_visible
CREATE POLICY "Public can read visible testimonials"
  ON testimonials FOR SELECT
  TO anon, authenticated
  USING (is_visible = true);

-- Open source contributions filtered by is_visible
CREATE POLICY "Public can read visible contributions"
  ON open_source_contributions FOR SELECT
  TO anon, authenticated
  USING (is_visible = true);

-- Achievements filtered by is_visible
CREATE POLICY "Public can read visible achievements"
  ON achievements FOR SELECT
  TO anon, authenticated
  USING (is_visible = true);

-- ── Authenticated write policies ─────────────────────────────────────────────
-- Profile: authenticated can do everything
CREATE POLICY "Authenticated can insert profile"
  ON profile FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update profile"
  ON profile FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated can delete profile"
  ON profile FOR DELETE
  TO authenticated
  USING (true);

-- Skills
CREATE POLICY "Authenticated can insert skills"
  ON skills FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update skills"
  ON skills FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated can delete skills"
  ON skills FOR DELETE
  TO authenticated
  USING (true);

-- Experience
CREATE POLICY "Authenticated can insert experience"
  ON experience FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update experience"
  ON experience FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated can delete experience"
  ON experience FOR DELETE
  TO authenticated
  USING (true);

-- Projects
CREATE POLICY "Authenticated can insert projects"
  ON projects FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update projects"
  ON projects FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated can delete projects"
  ON projects FOR DELETE
  TO authenticated
  USING (true);

-- Blog Posts
CREATE POLICY "Authenticated can read all blog posts"
  ON blog_posts FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can insert blog posts"
  ON blog_posts FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update blog posts"
  ON blog_posts FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated can delete blog posts"
  ON blog_posts FOR DELETE
  TO authenticated
  USING (true);

-- Testimonials
CREATE POLICY "Authenticated can insert testimonials"
  ON testimonials FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update testimonials"
  ON testimonials FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated can delete testimonials"
  ON testimonials FOR DELETE
  TO authenticated
  USING (true);

-- Open Source Contributions
CREATE POLICY "Authenticated can insert contributions"
  ON open_source_contributions FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update contributions"
  ON open_source_contributions FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated can delete contributions"
  ON open_source_contributions FOR DELETE
  TO authenticated
  USING (true);

-- Achievements
CREATE POLICY "Authenticated can insert achievements"
  ON achievements FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update achievements"
  ON achievements FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated can delete achievements"
  ON achievements FOR DELETE
  TO authenticated
  USING (true);

-- Contact Messages: public can INSERT, authenticated can SELECT and DELETE
CREATE POLICY "Public can insert contact messages"
  ON contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can read contact messages"
  ON contact_messages FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can update contact messages"
  ON contact_messages FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated can delete contact messages"
  ON contact_messages FOR DELETE
  TO authenticated
  USING (true);

-- ── Authenticated read-all policies (override visibility for admin) ──────────
-- These allow authenticated users to see ALL rows regardless of is_visible/is_published
CREATE POLICY "Authenticated can read all experience"
  ON experience FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can read all projects"
  ON projects FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can read all testimonials"
  ON testimonials FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can read all contributions"
  ON open_source_contributions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can read all achievements"
  ON achievements FOR SELECT
  TO authenticated
  USING (true);

-- ============================================================================
-- RPC Functions
-- ============================================================================

-- Increment blog post view count (callable by anyone)
CREATE OR REPLACE FUNCTION increment_view_count(post_id uuid)
RETURNS void AS $$
BEGIN
  UPDATE blog_posts
  SET view_count = view_count + 1
  WHERE id = post_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
