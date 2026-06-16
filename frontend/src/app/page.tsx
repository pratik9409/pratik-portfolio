"use client";

import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { RecruiterSection } from "@/components/sections/RecruiterSection";
import { ChatWidget } from "@/components/chat/ChatWidget";

// Dynamic import Three.js (client-only, no SSR)
const ParticleBackground = dynamic(
  () =>
    import("@/components/three/ParticleBackground").then(
      (m) => m.ParticleBackground
    ),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <ParticleBackground />
      <Navbar />

      <main className="relative">
        <HeroSection />

        {/* Divider gradient */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        <AboutSection />
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        <SkillsSection />
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        <ExperienceSection />
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        <ProjectsSection />
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        <BlogSection />
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        <GitHubSection />
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        <RecruiterSection />
      </main>

      <Footer />
      <ChatWidget />
    </>
  );
}
