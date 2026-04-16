# Portfolio Website - Setup Guide

## Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works)
- Git installed

---

## Step 1: Install Dependencies

```bash
cd portfolio
npm install
```

---

## Step 2: Create a Supabase Project

1. Go to https://supabase.com and sign in
2. Click **New Project**
3. Choose an organization, give it a name (e.g. `portfolio`), set a database password, and select a region close to you
4. Wait for the project to finish provisioning (~2 minutes)

---

## Step 3: Get Your Supabase Keys

1. In your Supabase project dashboard, go to **Settings > API**
2. Copy the following values:
   - **Project URL** (looks like `https://abcdefg.supabase.co`)
   - **anon public** key (under Project API keys)
   - **service_role** key (under Project API keys — keep this secret)

---

## Step 4: Configure Environment Variables

Open `.env.local` in the portfolio root and replace the placeholder values:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

---

## Step 5: Run the Database Migration

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Open the file `supabase/migrations/001_initial_schema.sql` from this project
4. Copy the entire contents and paste it into the SQL Editor
5. Click **Run** — this creates all 9 tables, Row Level Security policies, triggers, and functions

You should see a success message. You can verify by going to **Table Editor** — you should see these tables:
- profile
- skills
- experience
- projects
- blog_posts
- testimonials
- open_source_contributions
- achievements
- contact_messages

---

## Step 6: Seed Your Profile Data

1. In the SQL Editor, click **New Query** again
2. Open `supabase/seed.sql` from this project
3. Copy and paste the entire contents
4. Click **Run**

This populates your profile, skills, work experience, and projects with the data from your resume.

---

## Step 7: Create an Admin User

1. In Supabase dashboard, go to **Authentication > Users**
2. Click **Add User > Create New User**
3. Enter your email and a strong password
4. Check **Auto Confirm User**
5. Click **Create User**

This is the account you'll use to log into the admin panel at `/admin/login`.

---

## Step 8: Create a Storage Bucket

1. In Supabase dashboard, go to **Storage**
2. Click **New Bucket**
3. Name it exactly: `portfolio-assets`
4. Toggle **Public bucket** to ON
5. Click **Create Bucket**

This bucket stores uploaded images (profile avatar, project thumbnails, blog covers).

### Set Storage Policies

After creating the bucket:

1. Click on the `portfolio-assets` bucket
2. Go to **Policies** tab
3. Add these policies:

**Public read access:**
- Click **New Policy > For full customization**
- Policy name: `Public read`
- Allowed operation: `SELECT`
- Target roles: leave empty (applies to all)
- Policy definition: `true`
- Click **Save**

**Authenticated upload:**
- Click **New Policy > For full customization**
- Policy name: `Authenticated upload`
- Allowed operation: `INSERT`
- Target roles: `authenticated`
- Policy definition: `true`
- Click **Save**

**Authenticated delete:**
- Click **New Policy > For full customization**
- Policy name: `Authenticated delete`
- Allowed operation: `DELETE`
- Target roles: `authenticated`
- Policy definition: `true`
- Click **Save**

---

## Step 9: Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 to see your portfolio.

---

## Step 10: Log Into the Admin Panel

1. Go to http://localhost:3000/admin/login
2. Enter the email and password you created in Step 7
3. You'll be redirected to the admin dashboard

From here you can:
- Edit your profile, tagline, bio, and social links
- Add/remove/reorder skills
- Manage work experience entries
- Add portfolio projects with thumbnails and links
- Write and publish blog posts
- Add testimonials, open source contributions, and achievements
- View contact form submissions

---

## Updating Content (No Code Required)

All content is managed through the admin panel at `/admin`. Changes appear on the public site within 60 seconds (or instantly after admin saves).

| What to update | Where to go |
|---------------|-------------|
| Name, bio, social links | `/admin/profile` |
| Add a new skill | `/admin/skills` → Add Skill |
| Add a new job | `/admin/experience` → Add Experience |
| Add a project | `/admin/projects` → Add Project |
| Write a blog post | `/admin/blog` → Add Post |
| Add a testimonial | `/admin/testimonials` → Add Testimonial |
| Add an achievement | `/admin/achievements` → Add Achievement |
| View contact messages | `/admin/messages` |

---

## Deployment

### Option A: Vercel (Recommended)

1. Push this project to a GitHub repository
2. Go to https://vercel.com and import the repository
3. Add the three environment variables from `.env.local` in the Vercel project settings
4. Click Deploy

### Option B: Any Node.js Host

```bash
npm run build
npm start
```

Set the three environment variables on your hosting platform.

---

## Project Structure Overview

```
portfolio/
├── src/
│   ├── app/                  # All pages and routes
│   │   ├── page.tsx          # Public homepage
│   │   ├── blog/             # Blog pages
│   │   ├── admin/            # Admin panel (10 CRUD pages)
│   │   └── auth/             # Auth callback
│   ├── components/
│   │   ├── sections/         # 10 homepage sections
│   │   ├── layout/           # Navbar, footer
│   │   ├── admin/            # Admin panel components
│   │   ├── shared/           # Reusable cards, badges
│   │   └── ui/               # shadcn/ui base components
│   ├── lib/
│   │   ├── supabase/         # Database clients
│   │   ├── queries/          # Data fetching functions
│   │   ├── actions/          # Server actions (mutations)
│   │   └── types/            # TypeScript types
│   └── hooks/                # Custom React hooks
└── supabase/
    ├── migrations/           # Database schema SQL
    └── seed.sql              # Initial profile data
```

---

## Troubleshooting

**"Invalid API key" or blank page:**
Double-check your `.env.local` values. Restart the dev server after changing env vars.

**Admin login fails:**
Make sure you created the user with **Auto Confirm** checked in Supabase Auth.

**Images not loading:**
Verify the `portfolio-assets` storage bucket exists and is set to public. Check that storage policies are configured (Step 8).

**Sections show empty:**
Run the seed SQL (Step 6). Check the Table Editor in Supabase to confirm data exists.

**Build errors after pulling updates:**
Run `npm install` to ensure dependencies are up to date.
