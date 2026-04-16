"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/lib/types/database";

interface TestimonialCardProps {
  testimonial: Testimonial;
  index?: number;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="relative overflow-hidden rounded-xl border border-border/50 bg-card/50 p-6 transition-colors hover:border-border"
    >
      {/* Decorative quote mark */}
      <span
        className="pointer-events-none absolute -top-2 left-4 text-6xl font-bold leading-none text-primary/10"
        aria-hidden="true"
      >
        &ldquo;
      </span>

      {/* Rating */}
      {testimonial.rating != null && testimonial.rating > 0 && (
        <div className="mb-3 flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                "size-3.5",
                i < testimonial.rating!
                  ? "fill-amber-400 text-amber-400"
                  : "text-muted-foreground/30"
              )}
            />
          ))}
        </div>
      )}

      {/* Quote content */}
      <blockquote className="relative z-10 text-sm leading-relaxed text-muted-foreground">
        {testimonial.content}
      </blockquote>

      {/* Author */}
      <div className="mt-5 flex items-center gap-3">
        {testimonial.author_avatar_url ? (
          <Image
            src={testimonial.author_avatar_url}
            alt={testimonial.author_name}
            width={40}
            height={40}
            className="size-10 rounded-full object-cover"
          />
        ) : (
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {getInitials(testimonial.author_name)}
          </div>
        )}
        <div>
          <p className="text-sm font-medium text-foreground">
            {testimonial.author_name}
          </p>
          {(testimonial.author_role || testimonial.author_company) && (
            <p className="text-xs text-muted-foreground">
              {[testimonial.author_role, testimonial.author_company]
                .filter(Boolean)
                .join(" at ")}
            </p>
          )}
        </div>
      </div>

      {/* Decorative closing quote */}
      <span
        className="pointer-events-none absolute -bottom-4 right-4 text-6xl font-bold leading-none text-primary/10"
        aria-hidden="true"
      >
        &rdquo;
      </span>
    </motion.div>
  );
}
