"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon, TwitterIcon } from "@/components/shared/icons";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { Button } from "@/components/ui/button";
import type { Profile } from "@/lib/types/database";

const TYPEWRITER_PHRASES = [
  "Building scalable distributed systems",
  "Crafting microservices at scale",
  "Exploring Web3 & Blockchain",
  "Engineering high-performance backends",
];

const TYPING_SPEED = 60;
const DELETING_SPEED = 35;
const PAUSE_AFTER_TYPING = 1800;
const PAUSE_AFTER_DELETING = 400;

function useTypewriter(phrases: string[]) {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
      if (text.length < currentPhrase.length) {
        return {
          next: () => setText(currentPhrase.slice(0, text.length + 1)),
          delay: TYPING_SPEED,
        };
      }
      return {
        next: () => setIsDeleting(true),
        delay: PAUSE_AFTER_TYPING,
      };
    }

    if (text.length > 0) {
      return {
        next: () => setText(text.slice(0, -1)),
        delay: DELETING_SPEED,
      };
    }

    return {
      next: () => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      },
      delay: PAUSE_AFTER_DELETING,
    };
  }, [text, phraseIndex, isDeleting, phrases]);

  useEffect(() => {
    const { next, delay } = tick();
    const timeout = setTimeout(next, delay);
    return () => clearTimeout(timeout);
  }, [tick]);

  return text;
}

interface HeroProps {
  profile: Profile | null;
}

export function Hero({ profile }: HeroProps) {
  const typedText = useTypewriter(TYPEWRITER_PHRASES);

  function scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  const socialLinks = [
    {
      href: profile?.github_url || "#",
      icon: GitHubIcon,
      label: "GitHub",
    },
    {
      href: profile?.linkedin_url || "#",
      icon: LinkedInIcon,
      label: "LinkedIn",
    },
    {
      href: profile?.twitter_url || "#",
      icon: TwitterIcon,
      label: "Twitter",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />

      {/* Radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.65_0.2_265_/_0.12)_0%,transparent_70%)]" />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-4xl px-4 text-center"
      >
        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Hi, I&apos;m{" "}
          <span className="text-gradient">
            {profile?.full_name || "Arpit Trivedi"}
          </span>
        </motion.h1>

        {/* Title / Role */}
        <motion.p
          variants={itemVariants}
          className="mt-4 text-lg text-muted-foreground sm:text-xl md:text-2xl"
        >
          {profile?.title || "Senior Software Engineer"}
        </motion.p>

        {/* Typewriter tagline */}
        <motion.div
          variants={itemVariants}
          className="mt-6 flex h-8 items-center justify-center"
        >
          <span className="text-base text-primary sm:text-lg">
            {typedText}
          </span>
          <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-primary" />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            size="lg"
            onClick={() => scrollTo("projects")}
            className="h-11 px-6 text-sm"
          >
            View My Work
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => scrollTo("contact")}
            className="h-11 px-6 text-sm"
          >
            Get in Touch
          </Button>
          {profile?.resume_url && (
            <a href={profile.resume_url} target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="lg" className="h-11 px-6 text-sm">
                <Download className="size-4" data-icon="inline-start" />
                Resume
              </Button>
            </a>
          )}
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={itemVariants}
          className="mt-8 flex items-center justify-center gap-3"
        >
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <social.icon className="size-5" />
            </a>
          ))}
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={itemVariants}
          className="mt-14 flex items-center justify-center gap-8 sm:gap-12"
        >
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground sm:text-3xl">
              <AnimatedCounter
                value={profile?.years_of_experience ?? 5}
                suffix="+"
              />
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Years Experience
            </p>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground sm:text-3xl">
              <AnimatedCounter value={20} suffix="+" />
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Projects
            </p>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground sm:text-3xl">
              <AnimatedCounter value={15} suffix="+" />
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Technologies
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        onClick={() => scrollTo("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="size-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
