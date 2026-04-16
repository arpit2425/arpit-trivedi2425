"use client";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { ExperienceCard } from "@/components/shared/experience-card";
import type { Experience } from "@/lib/types/database";

interface ExperienceProps {
  experience: Experience[];
}

export function Experience({ experience }: ExperienceProps) {
  if (experience.length === 0) return null;

  return (
    <SectionWrapper id="experience">
      <SectionHeading
        title="Work Experience"
        gradient="Experience"
        subtitle="My professional journey and the impact I've made."
      />

      <div className="mx-auto max-w-3xl space-y-6">
        {experience.map((exp, index) => (
          <ExperienceCard
            key={exp.id}
            experience={exp}
            index={index}
            isLast={index === experience.length - 1}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
