"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { api } from "@/lib/api";
import { useEffect } from "react";
import { Project, projects, projectCategories } from "@/data/projects";
import { cn } from "@/lib/utils";
import {
  ExternalLink,
  ChevronRight,
  Layers,
  Target,
  Lightbulb,
  TrendingUp,
  X,
} from "lucide-react";
import { GithubIcon as Github } from "@/components/ui/BrandIcons";

export function ProjectsSection() {
  const [projectList, setProjectList] = useState<Project[]>(projects);
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  useEffect(() => {
    api.getProjects().then((data) => {
      if (data && data.length > 0) {
        setProjectList(data);
      }
    });
  }, []);

  const filtered =
    filter === "All"
      ? projectList
      : projectList.filter((p) => p.category.includes(filter));

  const selected = projectList.find((p) => p.id === selectedProject);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="absolute left-0 bottom-1/3 h-[500px] w-[500px] rounded-full bg-cyan-500/5 blur-[128px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
            Featured Work
          </p>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Projects That{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Define My Craft
            </span>
          </h2>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-all",
                filter === cat
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/10"
                  : "border border-white/[0.08] text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] hover:bg-white/[0.04]"
              )}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <GlassCard
                  className="group h-full cursor-pointer overflow-hidden"
                  glow
                  onClick={() => setSelectedProject(project.id)}
                >
                  {/* Category gradient bar */}
                  <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400" />

                  <div className="p-6">
                    {/* Categories */}
                    <div className="mb-3 flex flex-wrap gap-2">
                      {project.category.map((cat) => (
                        <span
                          key={cat}
                          className="rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-400"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>

                    <h3 className="mb-2 text-lg font-bold text-[var(--text-primary)] transition-colors group-hover:text-blue-400">
                      {project.title}
                    </h3>
                    <p className="mb-4 text-sm text-[var(--text-tertiary)]">
                      {project.subtitle}
                    </p>

                    {/* Key results */}
                    <div className="mb-4 space-y-1.5">
                      {project.results.slice(0, 2).map((result, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                        >
                          <TrendingUp className="h-3 w-3 mt-0.5 flex-shrink-0 text-green-400" />
                          {result}
                        </div>
                      ))}
                    </div>

                    {/* Tech tags */}
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 text-[10px] font-medium text-[var(--text-tertiary)]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 5 && (
                        <span className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 text-[10px] font-medium text-[var(--text-tertiary)]">
                          +{project.technologies.length - 5}
                        </span>
                      )}
                    </div>

                    {/* Links & CTA */}
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] text-[var(--text-tertiary)] transition-colors hover:text-[var(--text-primary)]"
                          >
                            <Github className="h-4 w-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] text-[var(--text-tertiary)] transition-colors hover:text-[var(--text-primary)]"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                      <span className="flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors group-hover:text-blue-300">
                        View Details
                        <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.1] bg-[var(--bg-secondary)] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[var(--text-secondary)] hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400" />

              <div className="p-8">
                <div className="mb-2 flex flex-wrap gap-2">
                  {selected.category.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400"
                    >
                      {cat}
                    </span>
                  ))}
                </div>

                <h2 className="mb-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {selected.title}
                </h2>
                <p className="mb-6 text-[var(--text-secondary)]">
                  {selected.subtitle}
                </p>

                <div className="space-y-6">
                  {/* Problem */}
                  <div>
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      <Target className="h-4 w-4 text-red-400" />
                      The Problem
                    </h3>
                    <p className="text-sm text-[var(--text-tertiary)]">
                      {selected.problem}
                    </p>
                  </div>

                  {/* Solution */}
                  <div>
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      <Lightbulb className="h-4 w-4 text-yellow-400" />
                      The Solution
                    </h3>
                    <p className="text-sm text-[var(--text-tertiary)]">
                      {selected.solution}
                    </p>
                  </div>

                  {/* Architecture Highlights */}
                  <div>
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      <Layers className="h-4 w-4 text-blue-400" />
                      Architecture Highlights
                    </h3>
                    <ul className="space-y-1.5">
                      {selected.architectureHighlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-[var(--text-tertiary)]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400/60" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Results */}
                  <div>
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      <TrendingUp className="h-4 w-4 text-green-400" />
                      Results
                    </h3>
                    <ul className="space-y-1.5">
                      {selected.results.map((r, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-[var(--text-tertiary)]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-400/60" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* All Technologies */}
                  <div>
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      Technology Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selected.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="mt-8 flex gap-3">
                  {selected.githubUrl && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-6 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-all hover:bg-white/[0.08]"
                    >
                      <Github className="h-4 w-4" />
                      View Code
                    </a>
                  )}
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/25"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
