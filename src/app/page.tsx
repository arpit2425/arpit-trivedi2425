import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Testimonials } from "@/components/sections/testimonials";
import { OpenSource } from "@/components/sections/open-source";
import { Achievements } from "@/components/sections/achievements";
import { BlogPreview } from "@/components/sections/blog-preview";
import { Contact } from "@/components/sections/contact";
import { getProfile } from "@/lib/queries/profile";
import { getSkills } from "@/lib/queries/skills";
import { getExperience } from "@/lib/queries/experience";
import { getProjects } from "@/lib/queries/projects";
import { getPublishedPosts } from "@/lib/queries/blog";
import { getTestimonials } from "@/lib/queries/testimonials";
import { getOpenSourceContributions } from "@/lib/queries/open-source";
import { getAchievements } from "@/lib/queries/achievements";

export const revalidate = 60;

export default async function Home() {
  const [
    profile,
    skills,
    experience,
    projects,
    posts,
    testimonials,
    contributions,
    achievements,
  ] = await Promise.all([
    getProfile(),
    getSkills(),
    getExperience(),
    getProjects(),
    getPublishedPosts(3),
    getTestimonials(),
    getOpenSourceContributions(),
    getAchievements(),
  ]);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Experience experience={experience} />
        <Projects projects={projects} />
        <Testimonials testimonials={testimonials} />
        <OpenSource contributions={contributions} />
        <Achievements achievements={achievements} />
        <BlogPreview posts={posts} />
        <Contact profile={profile} />
      </main>
      <Footer />
    </>
  );
}
