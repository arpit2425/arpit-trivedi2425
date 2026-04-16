"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/shared/project-card";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/types/database";

const FILTER_CATEGORIES = [
  "All",
  "Backend",
  "Fullstack",
  "Blockchain",
  "System Design",
] as const;

interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter(
      (project) =>
        project.category?.toLowerCase() === activeFilter.toLowerCase()
    );
  }, [projects, activeFilter]);

  // Only show categories that have projects
  const availableCategories = useMemo(() => {
    const categories = new Set(
      projects.map((p) => p.category?.toLowerCase()).filter(Boolean)
    );
    return FILTER_CATEGORIES.filter(
      (cat) => cat === "All" || categories.has(cat.toLowerCase())
    );
  }, [projects]);

  if (projects.length === 0) return null;

  return (
    <SectionWrapper id="projects">
      <SectionHeading
        title="Featured Projects"
        gradient="Projects"
        subtitle="A selection of projects that showcase my skills and experience."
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

      {/* Projects grid */}
      <motion.div layout className="grid gap-6 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </SectionWrapper>
  );
}
