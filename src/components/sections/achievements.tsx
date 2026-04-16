"use client";

import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { AchievementCard } from "@/components/shared/achievement-card";
import type { Achievement } from "@/lib/types/database";

interface AchievementsProps {
  achievements: Achievement[];
}

export function Achievements({ achievements }: AchievementsProps) {
  if (achievements.length === 0) return null;

  return (
    <SectionWrapper id="achievements">
      <SectionHeading
        title="Achievements"
        gradient="Achievements"
        subtitle="Milestones and recognitions along the way."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((achievement, index) => (
          <AchievementCard
            key={achievement.id}
            achievement={achievement}
            index={index}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
