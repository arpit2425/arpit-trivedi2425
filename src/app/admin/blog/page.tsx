import { getAllPosts } from "@/lib/queries/blog";
import { BlogClient } from "@/components/admin/blog-client";

export default async function AdminBlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Blog Posts</h2>
        <p className="text-muted-foreground">
          Manage your blog posts and articles.
        </p>
      </div>

      <BlogClient posts={posts} />
    </div>
  );
}
