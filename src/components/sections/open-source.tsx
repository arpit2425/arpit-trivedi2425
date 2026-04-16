"use client";

import { Star, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import type { OpenSourceContribution } from "@/lib/types/database";

interface OpenSourceProps {
  contributions: OpenSourceContribution[];
}

export function OpenSource({ contributions }: OpenSourceProps) {
  if (contributions.length === 0) return null;

  return (
    <SectionWrapper id="open-source">
      <SectionHeading
        title="Open Source"
        gradient="Open Source"
        subtitle="Contributing back to the community and building in the open."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {contributions.map((contribution, index) => (
          <motion.div
            key={contribution.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
          >
            <a
              href={contribution.project_url ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-xl border border-border/50 bg-card/50 p-5 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                  {contribution.project_name}
                </h3>
                <ExternalLink className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>

              {contribution.description && (
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                  {contribution.description}
                </p>
              )}

              <div className="mt-4 flex items-center gap-3">
                {contribution.language && (
                  <Badge variant="secondary" className="text-xs">
                    {contribution.language}
                  </Badge>
                )}
                {contribution.stars != null && contribution.stars > 0 && (
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star className="size-3 fill-amber-400 text-amber-400" />
                    {contribution.stars.toLocaleString()}
                  </span>
                )}
                {contribution.contribution_type && (
                  <span className="text-xs text-muted-foreground">
                    {contribution.contribution_type}
                  </span>
                )}
              </div>
            </a>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
