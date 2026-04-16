"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { BlogCard } from "@/components/shared/blog-card";
import { Button } from "@/components/ui/button";
import type { BlogPost } from "@/lib/types/database";

interface BlogPreviewProps {
  posts: BlogPost[];
}

export function BlogPreview({ posts }: BlogPreviewProps) {
  if (posts.length === 0) return null;

  return (
    <SectionWrapper id="blog">
      <SectionHeading
        title="Latest Blog Posts"
        gradient="Blog Posts"
        subtitle="Thoughts, tutorials, and insights on software engineering."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.slice(0, 3).map((post, index) => (
          <BlogCard key={post.id} post={post} index={index} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link href="/blog">
          <Button variant="outline" size="lg" className="h-11 px-6 text-sm">
            View All Posts
            <ArrowRight className="size-4" data-icon="inline-end" />
          </Button>
        </Link>
      </div>
    </SectionWrapper>
  );
}
