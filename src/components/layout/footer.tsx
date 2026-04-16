import { Mail, ArrowUp } from "lucide-react";
import { GitHubIcon, LinkedInIcon, TwitterIcon } from "@/components/shared/icons";
import { SOCIAL_LINKS, SITE_CONFIG } from "@/lib/constants";

const socialLinks = [
  { href: SOCIAL_LINKS.github, icon: GitHubIcon, label: "GitHub" },
  { href: SOCIAL_LINKS.linkedin, icon: LinkedInIcon, label: "LinkedIn" },
  { href: SOCIAL_LINKS.twitter, icon: TwitterIcon, label: "Twitter" },
  { href: SOCIAL_LINKS.email, icon: Mail, label: "Email" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Name & Copyright */}
          <div className="text-center md:text-left">
            <p className="text-sm font-medium text-foreground">
              {SITE_CONFIG.name}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={social.label}
                className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <social.icon className="size-4" />
              </a>
            ))}
          </div>

          {/* Back to Top & Credit */}
          <div className="flex flex-col items-center gap-2 md:items-end">
            <a
              href="#"
              className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowUp className="size-3" />
              Back to top
            </a>
            <p className="text-xs text-muted-foreground/60">
              Built with Next.js
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
