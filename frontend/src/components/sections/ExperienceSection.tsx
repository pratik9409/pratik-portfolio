"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { experience } from "@/data/experience";
import {
  Briefcase,
  MapPin,
  Calendar,
  ChevronDown,
  Zap,
  TrendingUp,
} from "lucide-react";

export function ExperienceSection() {
  const [expanded, setExpanded] = useState<string | null>(experience[0].id);

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-purple-500/5 blur-[128px]" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-purple-400">
            Career Journey
          </p>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Professional{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-transparent sm:left-8" />

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="relative pl-16 sm:pl-20">
                  {/* Timeline dot */}
                  <div className="absolute left-4 top-6 flex h-5 w-5 items-center justify-center sm:left-6">
                    <div className="h-3 w-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 shadow-lg shadow-blue-500/30" />
                    <div className="absolute h-5 w-5 animate-ping rounded-full bg-blue-400/30" />
                  </div>

                  <GlassCard
                    className="overflow-hidden"
                    hover={false}
                    onClick={() =>
                      setExpanded(expanded === exp.id ? null : exp.id)
                    }
                  >
                    {/* Header */}
                    <div className="cursor-pointer p-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-[var(--text-primary)]">
                            {exp.role}
                          </h3>
                          <p className="mt-1 text-lg font-medium text-blue-400">
                            {exp.company}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-[var(--text-tertiary)]">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5" />
                              {exp.period}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" />
                              {exp.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Briefcase className="h-3.5 w-3.5" />
                              {exp.type}
                            </span>
                          </div>
                        </div>
                        <motion.div
                          animate={{ rotate: expanded === exp.id ? 180 : 0 }}
                          className="flex-shrink-0 text-[var(--text-tertiary)]"
                        >
                          <ChevronDown className="h-5 w-5" />
                        </motion.div>
                      </div>

                      {/* Tech tags (always visible) */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {exp.technologies.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs font-medium text-[var(--text-tertiary)]"
                          >
                            {tech}
                          </span>
                        ))}
                        {exp.technologies.length > 6 && (
                          <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs font-medium text-[var(--text-tertiary)]">
                            +{exp.technologies.length - 6} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Expandable content */}
                    <AnimatePresence>
                      {expanded === exp.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-white/[0.06] px-6 pb-6 pt-4">
                            <div className="grid gap-6 md:grid-cols-2">
                              {/* Responsibilities */}
                              <div>
                                <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                                  <Zap className="h-4 w-4 text-blue-400" />
                                  Key Contributions
                                </h4>
                                <ul className="space-y-2">
                                  {exp.responsibilities.map((resp, j) => (
                                    <li
                                      key={j}
                                      className="flex items-start gap-2 text-sm text-[var(--text-tertiary)]"
                                    >
                                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400/60" />
                                      {resp}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Impact */}
                              <div>
                                <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                                  <TrendingUp className="h-4 w-4 text-green-400" />
                                  Impact & Results
                                </h4>
                                <ul className="space-y-2">
                                  {exp.impact.map((imp, j) => (
                                    <li
                                      key={j}
                                      className="flex items-start gap-2 text-sm text-[var(--text-tertiary)]"
                                    >
                                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-400/60" />
                                      {imp}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* All techs when expanded */}
                            {exp.technologies.length > 6 && (
                              <div className="mt-4 flex flex-wrap gap-2">
                                {exp.technologies.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs font-medium text-[var(--text-tertiary)]"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </GlassCard>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
