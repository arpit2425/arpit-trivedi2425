"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  name: string;
  category?: string;
  iconName?: string;
}

const categoryColors: Record<string, string> = {
  frontend: "border-blue-500/30 hover:border-blue-500/60 hover:shadow-blue-500/10",
  backend: "border-green-500/30 hover:border-green-500/60 hover:shadow-green-500/10",
  database: "border-amber-500/30 hover:border-amber-500/60 hover:shadow-amber-500/10",
  devops: "border-purple-500/30 hover:border-purple-500/60 hover:shadow-purple-500/10",
  tools: "border-pink-500/30 hover:border-pink-500/60 hover:shadow-pink-500/10",
  language: "border-cyan-500/30 hover:border-cyan-500/60 hover:shadow-cyan-500/10",
  blockchain: "border-orange-500/30 hover:border-orange-500/60 hover:shadow-orange-500/10",
};

const defaultColor = "border-primary/30 hover:border-primary/60 hover:shadow-primary/10";

export function SkillBadge({ name, category }: SkillBadgeProps) {
  const colorClasses = category
    ? categoryColors[category.toLowerCase()] || defaultColor
    : defaultColor;

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border bg-card/50 px-4 py-2 text-sm font-medium text-foreground transition-all hover:shadow-lg",
        colorClasses
      )}
    >
      <span>{name}</span>
    </motion.div>
  );
}
