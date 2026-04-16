"use client";

import { useState, useRef } from "react";
import { Mail, MapPin, Circle, Send } from "lucide-react";
import { toast } from "sonner";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { GitHubIcon, LinkedInIcon, TwitterIcon } from "@/components/shared/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { submitContactMessage } from "@/lib/actions/messages";
import type { Profile } from "@/lib/types/database";

interface ContactProps {
  profile: Profile | null;
}

export function Contact({ profile }: ContactProps) {
  const [isPending, setIsPending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsPending(true);

    try {
      const formData = new FormData(e.currentTarget);
      const result = await submitContactMessage(formData);

      if (result.success) {
        toast.success("Message sent successfully! I'll get back to you soon.");
        formRef.current?.reset();
      } else {
        toast.error(result.error || "Failed to send message. Please try again.");
      }
    } catch {
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsPending(false);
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

  return (
    <SectionWrapper id="contact">
      <SectionHeading
        title="Get in Touch"
        gradient="Touch"
        subtitle="Have a project in mind or just want to say hello? I'd love to hear from you."
      />

      <div className="grid gap-12 md:grid-cols-2">
        {/* Contact info */}
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Let&apos;s connect
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              I&apos;m always open to discussing new projects, creative ideas, or
              opportunities to be part of something great.
            </p>
          </div>

          <div className="space-y-4">
            {profile?.email && (
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Mail className="size-4" />
                </div>
                <span>{profile.email}</span>
              </a>
            )}

            {profile?.location && (
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MapPin className="size-4" />
                </div>
                <span>{profile.location}</span>
              </div>
            )}

            {profile?.available_for_hire && (
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="flex size-10 items-center justify-center rounded-lg bg-green-500/10 text-green-500">
                  <Circle className="size-3 fill-current" />
                </div>
                <span className="text-green-500">Available for hire</span>
              </div>
            )}
          </div>

          {/* Social links */}
          <div>
            <p className="mb-3 text-sm font-medium text-foreground">
              Follow me
            </p>
            <div className="flex items-center gap-3">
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
            </div>
          </div>
        </div>

        {/* Contact form */}
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                required
                placeholder="Your name"
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="h-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              name="subject"
              placeholder="What's this about?"
              className="h-10"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              name="message"
              required
              placeholder="Tell me about your project or just say hello..."
              className="min-h-32 resize-none"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={isPending}
            className="h-11 w-full text-sm sm:w-auto sm:px-8"
          >
            {isPending ? (
              "Sending..."
            ) : (
              <>
                <Send className="size-4" data-icon="inline-start" />
                Send Message
              </>
            )}
          </Button>
        </form>
      </div>
    </SectionWrapper>
  );
}
