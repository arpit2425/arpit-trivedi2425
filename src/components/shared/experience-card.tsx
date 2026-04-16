"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Experience } from "@/lib/types/database";

interface ExperienceCardProps {
  experience: Experience;
  index?: number;
  isLast?: boolean;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function parseDescription(description: string | null): string[] {
  if (!description) return [];
  return description
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

export function ExperienceCard({ experience, index = 0, isLast = false }: ExperienceCardProps) {
  const bullets = parseDescription(experience.description);
  const dateRange = `${formatDate(experience.start_date)} - ${
    experience.end_date ? formatDate(experience.end_date) : "Present"
  }`;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="relative pl-8 md:pl-10"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-1.5 flex size-4 items-center justify-center">
        <div className="size-3 rounded-full border-2 border-primary bg-background" />
      </div>

      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[7px] top-5 bottom-0 w-px bg-border" />
      )}

      {/* Card content */}
      <div className="rounded-xl border border-border/50 bg-card/50 p-5 transition-colors hover:border-border">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-foreground">
              {experience.role}
            </h3>
            <p className="text-sm font-medium text-primary">
              {experience.company_url ? (
                <a
                  href={experience.company_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {experience.company_name}
                </a>
              ) : (
                experience.company_name
              )}
              {experience.location && (
                <span className="text-muted-foreground"> &middot; {experience.location}</span>
              )}
            </p>
          </div>
          <span className="shrink-0 text-xs text-muted-foreground">
            {dateRange}
          </span>
        </div>

        {/* Description bullets */}
        {bullets.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {bullets.map((bullet, i) => (
              <li
                key={i}
                className="flex gap-2 text-sm text-muted-foreground"
              >
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary/50" />
                <span>{bullet.replace(/^[-*]\s*/, "")}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Technologies */}
        {experience.technologies && experience.technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {experience.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
