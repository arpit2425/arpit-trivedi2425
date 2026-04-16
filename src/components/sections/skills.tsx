"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { SkillBadge } from "@/components/shared/skill-badge";
import { cn } from "@/lib/utils";
import type { Skill } from "@/lib/types/database";

const FILTER_CATEGORIES = [
  "All",
  "Language",
  "Frontend",
  "Backend",
  "Database",
  "DevOps",
  "Blockchain",
  "Tools",
] as const;

interface SkillsProps {
  skills: Skill[];
}

export function Skills({ skills }: SkillsProps) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredSkills = useMemo(() => {
    if (activeFilter === "All") return skills;
    return skills.filter(
      (skill) => skill.category.toLowerCase() === activeFilter.toLowerCase()
    );
  }, [skills, activeFilter]);

  // Only show categories that have skills
  const availableCategories = useMemo(() => {
    const categories = new Set(
      skills.map((s) => s.category.toLowerCase())
    );
    return FILTER_CATEGORIES.filter(
      (cat) => cat === "All" || categories.has(cat.toLowerCase())
    );
  }, [skills]);

  if (skills.length === 0) return null;

  return (
    <SectionWrapper id="skills">
      <SectionHeading
        title="Technical Skills"
        gradient="Skills"
        subtitle="Technologies and tools I use to bring ideas to life."
      />

      {/* Filter buttons */}
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {availableCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveFilter(category)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-all",
              activeFilter === category
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Skills grid */}
      <motion.div
        layout
        className="flex flex-wrap justify-center gap-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => (
            <motion.div
              key={skill.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.25 }}
            >
              <SkillBadge
                name={skill.name}
                category={skill.category}
                iconName={skill.icon_name ?? undefined}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </SectionWrapper>
  );
}
