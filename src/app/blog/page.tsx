import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { BlogCard } from "@/components/shared/blog-card";
import { getPublishedPosts } from "@/lib/queries/blog";

export const revalidate = 60;

export const metadata = {
  title: "Blog | Arpit Trivedi",
  description:
    "Thoughts, tutorials, and insights on software engineering, distributed systems, and blockchain technology.",
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24">
        <SectionWrapper id="blog-listing">
          <SectionHeading
            title="Blog"
            gradient="Blog"
            subtitle="Thoughts, tutorials, and insights on software engineering."
          />

          {posts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">
              No blog posts yet. Check back soon!
            </p>
          )}
        </SectionWrapper>
      </main>
      <Footer />
    </>
  );
}
