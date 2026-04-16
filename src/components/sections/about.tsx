"use client";

import Image from "next/image";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import type { Profile } from "@/lib/types/database";

interface AboutProps {
  profile: Profile | null;
}

export function About({ profile }: AboutProps) {
  if (!profile) return null;

  return (
    <SectionWrapper id="about">
      <SectionHeading
        title="About Me"
        gradient="Me"
        subtitle="A passionate engineer who loves building things that matter."
      />

      <div className="grid items-center gap-12 md:grid-cols-2">
        {/* Avatar */}
        <div className="flex justify-center">
          <div className="relative">
            {/* Gradient ring */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary via-primary/50 to-primary/20 opacity-75 blur-sm" />
            <div className="relative size-56 overflow-hidden rounded-full border-2 border-background sm:size-64 md:size-72">
              {profile.avatar_url ? (
                <Image
                  src={profile.avatar_url}
                  alt={profile.full_name}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                  <span className="text-6xl font-bold text-primary/40">
                    {profile.full_name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bio + Stats */}
        <div>
          {profile.bio && (
            <div className="space-y-4 text-muted-foreground">
              {profile.bio.split("\n").filter(Boolean).map((paragraph, i) => (
                <p key={i} className="text-sm leading-relaxed sm:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {/* Quick stats */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-border/50 bg-card/50 p-4 text-center">
              <p className="text-2xl font-bold text-foreground">
                <AnimatedCounter
                  value={profile.years_of_experience ?? 5}
                  suffix="+"
                />
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Years of Experience
              </p>
            </div>
            <div className="rounded-xl border border-border/50 bg-card/50 p-4 text-center">
              <p className="text-2xl font-bold text-foreground">
                <AnimatedCounter value={5} suffix="+" />
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Companies Worked
              </p>
            </div>
            <div className="rounded-xl border border-border/50 bg-card/50 p-4 text-center">
              <p className="text-2xl font-bold text-foreground">
                <AnimatedCounter value={15} suffix="+" />
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Technologies
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
