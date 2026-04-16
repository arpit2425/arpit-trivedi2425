"use client";

import { motion } from "framer-motion";
import { Trophy, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Achievement } from "@/lib/types/database";

interface AchievementCardProps {
  achievement: Achievement;
  index?: number;
}

function formatDate(dateString: string | null): string | null {
  if (!dateString) return null;
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export function AchievementCard({ achievement, index = 0 }: AchievementCardProps) {
  const formattedDate = formatDate(achievement.date);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="group rounded-xl border border-border/50 bg-card/50 p-5 transition-colors hover:border-border"
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Trophy className="size-5" />
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-foreground">
              {achievement.title}
            </h3>
            {achievement.url && (
              <a
                href={achievement.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
                aria-label={`Link for ${achievement.title}`}
              >
                <ExternalLink className="size-3.5" />
              </a>
            )}
          </div>

          {achievement.description && (
            <p className="mt-1 text-sm text-muted-foreground">
              {achievement.description}
            </p>
          )}

          <div className="mt-3 flex items-center gap-2">
            {achievement.category && (
              <Badge variant="secondary" className="text-xs">
                {achievement.category}
              </Badge>
            )}
            {formattedDate && (
              <span className="text-xs text-muted-foreground">
                {formattedDate}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
