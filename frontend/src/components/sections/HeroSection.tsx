"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { RotatingText, LetterReveal } from "@/components/ui/AnimatedText";
import { profile } from "@/data/profile";
import {
  ArrowDown,
  Download,
  FolderOpen,
  MessageSquareText,
} from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-12 lg:pt-32 lg:pb-16"
    >
      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-blue-500/20 blur-[128px]" />
      <div className="absolute bottom-1/4 -right-32 h-96 w-96 rounded-full bg-purple-500/15 blur-[128px]" />
      <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[96px]" />

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        {/* Profile Image */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 opacity-75 blur-md" />
            <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-white/20 sm:h-40 sm:w-40">
              <Image
                src={profile.profileImage}
                alt={profile.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>

        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-400 sm:text-base"
        >
          Welcome to my portfolio
        </motion.p>

        {/* Name */}
        <h1 className="mb-6 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
          <LetterReveal text="Hi, I'm " delay={0.5} />
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            <LetterReveal text={profile.name} delay={0.8} />
          </span>
        </h1>

        {/* Rotating Titles */}
        <div className="mb-8 h-12 text-xl font-medium text-[var(--text-secondary)] sm:text-2xl lg:text-3xl">
          <RotatingText
            texts={profile.rotatingTitles}
            interval={3000}
            className="inline-flex items-center gap-2"
          />
        </div>

        {/* Summary */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mx-auto mb-10 max-w-2xl text-base text-[var(--text-tertiary)] sm:text-lg"
        >
          Building production AI systems at the intersection of{" "}
          <span className="text-blue-400">Generative AI</span>,{" "}
          <span className="text-purple-400">Financial Intelligence</span>, and{" "}
          <span className="text-cyan-400">Enterprise ML</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#projects"
            className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5"
          >
            <FolderOpen className="h-4 w-4 transition-transform group-hover:scale-110" />
            View Projects
          </a>
          <a
            href={profile.resumeUrl}
            download
            className="group flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-8 py-3.5 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-sm transition-all hover:bg-white/[0.08] hover:-translate-y-0.5"
          >
            <Download className="h-4 w-4 transition-transform group-hover:scale-110" />
            Download Resume
          </a>
          <button
            onClick={() => {
              const event = new CustomEvent("toggleChat");
              window.dispatchEvent(event);
            }}
            className="group flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-8 py-3.5 text-sm font-semibold text-purple-300 transition-all hover:bg-purple-500/20 hover:-translate-y-0.5"
          >
            <MessageSquareText className="h-4 w-4 transition-transform group-hover:scale-110" />
            Talk To My AI
          </button>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-8 py-6 backdrop-blur-sm sm:gap-12"
        >
          {profile.highlights.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-[var(--text-tertiary)] sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest text-[var(--text-tertiary)]">
            Scroll
          </span>
          <ArrowDown className="h-4 w-4 text-[var(--text-tertiary)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
