"use client";

import { Mail, Heart } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin, MediumIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06] bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-xs font-bold text-white">
                PA
              </div>
              <span className="font-semibold text-[var(--text-primary)]">
                Pratik Abnave
              </span>
            </div>
            <p className="mt-3 text-sm text-[var(--text-tertiary)]">
              AI Engineer specialising in generative AI systems for financial
              intelligence and production ML systems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                "About",
                "Skills",
                "Experience",
                "Projects",
                "Blog",
                "Contact",
              ].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm text-[var(--text-tertiary)] transition-colors hover:text-blue-400"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Connect
            </h4>
            <div className="flex gap-3">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[var(--text-secondary)] transition-all hover:border-white/20 hover:text-[var(--text-primary)]"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[var(--text-secondary)] transition-all hover:border-white/20 hover:text-[var(--text-primary)]"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={profile.links.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[var(--text-secondary)] transition-all hover:border-white/20 hover:text-[var(--text-primary)]"
                aria-label="Medium"
              >
                <MediumIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[var(--text-secondary)] transition-all hover:border-white/20 hover:text-[var(--text-primary)]"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-sm text-[var(--text-tertiary)]">
            © {currentYear} Pratik Abnave. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-sm text-[var(--text-tertiary)]">
            Built with <Heart className="h-3 w-3 text-red-400" /> using Next.js
            & AI
          </p>
        </div>
      </div>
    </footer>
  );
}
