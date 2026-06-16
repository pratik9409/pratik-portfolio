"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { profile } from "@/data/profile";
import { education, certifications } from "@/data/education";
import {
  User,
  GraduationCap,
  Award,
  TrendingUp,
  Code2,
  Brain,
  Database,
  Cloud,
  BookOpen,
  BarChart3,
  Server,
  Target,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  "graduation-cap": <GraduationCap className="h-5 w-5" />,
  "book-open": <BookOpen className="h-5 w-5" />,
  cloud: <Cloud className="h-5 w-5" />,
  "bar-chart": <BarChart3 className="h-5 w-5" />,
  "trending-up": <TrendingUp className="h-5 w-5" />,
  server: <Server className="h-5 w-5" />,
};

const achievements = [
  {
    icon: <Brain className="h-6 w-6" />,
    title: "Production RAG Systems",
    description:
      "Built RAG pipelines with 1,536-dim embeddings, semantic retrieval, and citation-aware GPT-4 generation",
  },
  {
    icon: <Code2 className="h-6 w-6" />,
    title: "65K+ LOC AI Agent",
    description:
      "Architected multimodal AI sales agent with GPT-4 intent classification across 28 intents and 43 workflows",
  },
  {
    icon: <Database className="h-6 w-6" />,
    title: "10M+ Records Processed",
    description:
      "End-to-end data pipelines processing millions of records with 35% improved reliability",
  },
  {
    icon: <Target className="h-6 w-6" />,
    title: "98.7% Model Accuracy",
    description:
      "Fraud detection system with XGBoost + GNN ensemble, reducing false positives by 32%",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-blue-400">
            About Me
          </p>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Crafting Intelligence,{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              One Model at a Time
            </span>
          </h2>
        </motion.div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <GlassCard className="mx-auto max-w-4xl p-8 sm:p-10" hover={false}>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-400">
                <User className="h-6 w-6" />
              </div>
              <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {profile.summary}
              </p>
            </div>
          </GlassCard>
        </motion.div>

        {/* Key Achievements */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {achievements.map((achievement, i) => (
            <motion.div key={i} variants={item}>
              <GlassCard className="h-full p-6" glow>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-400">
                  {achievement.icon}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-[var(--text-primary)]">
                  {achievement.title}
                </h3>
                <p className="text-sm text-[var(--text-tertiary)]">
                  {achievement.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Education & Certifications */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-6 flex items-center gap-3">
              <GraduationCap className="h-6 w-6 text-blue-400" />
              <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                Education
              </h3>
            </div>
            <div className="space-y-4">
              {education.map((edu) => (
                <GlassCard key={edu.id} className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                      {iconMap[edu.icon]}
                    </div>
                    <div>
                      <h4 className="font-semibold text-[var(--text-primary)]">
                        {edu.degree}
                      </h4>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {edu.institution}
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-tertiary)]">
                        {edu.university} • {edu.year}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-6 flex items-center gap-3">
              <Award className="h-6 w-6 text-purple-400" />
              <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                Certifications
              </h3>
            </div>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <GlassCard key={cert.id} className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
                      {iconMap[cert.icon]}
                    </div>
                    <div>
                      <h4 className="font-semibold text-[var(--text-primary)]">
                        {cert.title}
                      </h4>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {cert.issuer}
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-tertiary)]">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
