"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { api } from "@/lib/api";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  Star,
  GitFork,
  Code2,
  GitCommit,
  ArrowUpRight,
  Activity,
} from "lucide-react";
import { GithubIcon as Github } from "@/components/ui/BrandIcons";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const repos = [
  {
    name: "QuantaCore-Financial-Intelligence",
    description:
      "Temporal Knowledge Graph + Multi-Agent RAG for Investment Research",
    language: "Python",
    stars: 45,
    forks: 12,
    languageColor: "#3572A5",
  },
  {
    name: "AI-Fraud-Detection",
    description:
      "Real-time fraud detection with XGBoost, GNN, and SHAP explainability",
    language: "Python",
    stars: 38,
    forks: 8,
    languageColor: "#3572A5",
  },
  {
    name: "MedAI-Clinical-Platform",
    description:
      "Multi-Agent Clinical AI with Vision Transformers and LangGraph",
    language: "Python",
    stars: 32,
    forks: 6,
    languageColor: "#3572A5",
  },
  {
    name: "RAG-Pipeline-Template",
    description:
      "Production-ready RAG template with Qdrant, reranking, and citations",
    language: "Python",
    stars: 28,
    forks: 10,
    languageColor: "#3572A5",
  },
  {
    name: "ML-Monitoring-Dashboard",
    description:
      "Real-time model drift detection and monitoring with Evidently AI",
    language: "TypeScript",
    stars: 22,
    forks: 5,
    languageColor: "#2b7489",
  },
  {
    name: "LangGraph-Agent-Toolkit",
    description:
      "Multi-agent orchestration framework with custom tools and memory",
    language: "Python",
    stars: 19,
    forks: 4,
    languageColor: "#3572A5",
  },
];

const commitActivity = [
  { month: "Jan", commits: 45 },
  { month: "Feb", commits: 62 },
  { month: "Mar", commits: 78 },
  { month: "Apr", commits: 55 },
  { month: "May", commits: 89 },
  { month: "Jun", commits: 72 },
  { month: "Jul", commits: 95 },
  { month: "Aug", commits: 68 },
  { month: "Sep", commits: 84 },
  { month: "Oct", commits: 91 },
  { month: "Nov", commits: 76 },
  { month: "Dec", commits: 58 },
];



export function GitHubSection() {
  const [gitStats, setGitStats] = useState({
    stars: 200,
    forks: 60,
    repos_count: 35,
    contributions: 1200,
    languages: { "Python": 65, "TypeScript": 15, "SQL": 10, "Jupyter": 5, "Other": 5 }
  });

  useEffect(() => {
    api.getGithubStats().then((data) => {
      if (data) {
        setGitStats(data);
      }
    });
  }, []);

  const dynamicStats = [
    { label: "Total Repos", value: `${gitStats.repos_count}+`, icon: Code2 },
    { label: "Total Stars", value: `${gitStats.stars}+`, icon: Star },
    { label: "Total Commits", value: `${gitStats.contributions > 1000 ? (gitStats.contributions / 1000).toFixed(1) + "K" : gitStats.contributions}+`, icon: GitCommit },
    { label: "Total Forks", value: `${gitStats.forks}+`, icon: GitFork },
  ];

  const dynamicLanguages = Object.entries(gitStats.languages).map(([name, value]) => {
    let color = "#6366f1";
    if (name === "Python") color = "#3572A5";
    else if (name === "TypeScript") color = "#2b7489";
    else if (name === "SQL") color = "#e38c00";
    else if (name === "Jupyter") color = "#DA5B0B";
    else if (name === "JavaScript") color = "#f1e05a";
    else if (name === "HTML") color = "#e34c26";
    return { name, value, color };
  });

  return (
    <section id="github" className="relative py-24 sm:py-32">
      <div className="absolute left-1/3 top-1/3 h-[400px] w-[400px] rounded-full bg-orange-500/5 blur-[128px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-orange-400">
            Open Source
          </p>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            GitHub{" "}
            <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
              Activity
            </span>
          </h2>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {dynamicStats.map(({ label, value, icon: Icon }) => (
            <GlassCard key={label} className="p-5 text-center" hover={false}>
              <Icon className="mx-auto mb-2 h-6 w-6 text-orange-400" />
              <div className="text-2xl font-bold text-[var(--text-primary)]">
                {value}
              </div>
              <div className="text-xs text-[var(--text-tertiary)]">{label}</div>
            </GlassCard>
          ))}
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Commit Activity Chart */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-6" hover={false}>
              <div className="mb-4 flex items-center gap-2">
                <Activity className="h-5 w-5 text-orange-400" />
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  Commit Activity
                </h3>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={commitActivity}>
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "var(--text-tertiary)", fontSize: 12 }}
                  />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.9)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: "12px",
                      color: "#e2e8f0",
                    }}
                  />
                  <Bar dataKey="commits" radius={[4, 4, 0, 0]}>
                    {commitActivity.map((_, i) => (
                      <Cell
                        key={i}
                        fill={`hsl(${30 + i * 5}, 80%, ${55 + i * 2}%)`}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>
          </motion.div>

          {/* Language Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-6" hover={false}>
              <div className="mb-4 flex items-center gap-2">
                <Code2 className="h-5 w-5 text-orange-400" />
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  Languages
                </h3>
              </div>
              <div className="flex items-center gap-6">
                <ResponsiveContainer width="50%" height={200}>
                  <PieChart>
                    <Pie
                      data={dynamicLanguages}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {dynamicLanguages.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(15, 23, 42, 0.9)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "12px",
                        color: "#e2e8f0",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2">
                  {dynamicLanguages.map((lang) => (
                    <div key={lang.name} className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="text-sm text-[var(--text-secondary)]">
                        {lang.name}
                      </span>
                      <span className="text-xs text-[var(--text-tertiary)]">
                        {lang.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Repository Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {repos.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={`https://github.com/pratik9409/${repo.name}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group"
            >
              <GlassCard className="h-full p-5">
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Github className="h-4 w-4 text-[var(--text-tertiary)]" />
                    <span className="text-sm font-semibold text-[var(--text-primary)] transition-colors group-hover:text-blue-400">
                      {repo.name}
                    </span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-tertiary)] opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mb-3 text-xs text-[var(--text-tertiary)] line-clamp-2">
                  {repo.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-[var(--text-tertiary)]">
                  <span className="flex items-center gap-1">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: repo.languageColor }}
                    />
                    {repo.language}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="h-3 w-3" />
                    {repo.forks}
                  </span>
                </div>
              </GlassCard>
            </motion.a>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/pratik9409"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-6 py-3 text-sm font-medium text-orange-400 transition-all hover:bg-orange-500/20"
          >
            <Github className="h-4 w-4" />
            View Full GitHub Profile
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
