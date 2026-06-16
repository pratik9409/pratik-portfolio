"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { api } from "@/lib/api";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  BookOpen,
  Clock,
  ArrowUpRight,
  Tag,
} from "lucide-react";

const blogPosts = [
  {
    id: "1",
    title: "Building Production RAG Systems: Lessons from the Trenches",
    excerpt:
      "Deep dive into designing fault-tolerant RAG pipelines with citation-aware retrieval, semantic chunking strategies, and reranking for enterprise applications.",
    category: "Generative AI",
    tags: ["RAG", "LangChain", "Production AI"],
    readingTime: "12 min",
    date: "2025-06-01",
    url: "https://medium.com/@pratikabnave97",
    featured: true,
  },
  {
    id: "2",
    title: "Fine-Tuning LLMs with DPO: A Practical Guide",
    excerpt:
      "How I fine-tuned Mistral-7B on financial analyst preference pairs using Direct Preference Optimisation, including dataset curation and evaluation.",
    category: "LLM Engineering",
    tags: ["DPO", "Fine-tuning", "Mistral"],
    readingTime: "15 min",
    date: "2025-05-15",
    url: "https://medium.com/@pratikabnave97",
    featured: true,
  },
  {
    id: "3",
    title: "Multi-Agent AI Systems with CrewAI & LangGraph",
    excerpt:
      "Orchestrating autonomous AI agents for complex financial workflows — from architecture design to production deployment.",
    category: "AI Agents",
    tags: ["CrewAI", "LangGraph", "Agents"],
    readingTime: "10 min",
    date: "2025-04-20",
    url: "https://medium.com/@pratikabnave97",
    featured: false,
  },
  {
    id: "4",
    title: "MLOps at Scale: Monitoring Model Drift in Production",
    excerpt:
      "Real-world strategies for tracking feature distribution shifts, prediction confidence decay, and automated retraining triggers.",
    category: "MLOps",
    tags: ["MLOps", "Monitoring", "Evidently AI"],
    readingTime: "8 min",
    date: "2025-03-10",
    url: "https://medium.com/@pratikabnave97",
    featured: false,
  },
  {
    id: "5",
    title: "Temporal Knowledge Graphs for Financial AI",
    excerpt:
      "Why standard vector RAG fails for time-aware queries and how Neo4j temporal graphs solve the problem for SEC filing analysis.",
    category: "Data Engineering",
    tags: ["Neo4j", "Knowledge Graphs", "Finance"],
    readingTime: "14 min",
    date: "2025-02-28",
    url: "https://medium.com/@pratikabnave97",
    featured: false,
  },
  {
    id: "6",
    title: "Building Explainable AI with SHAP for Fraud Detection",
    excerpt:
      "Implementing model interpretability in real-time fraud detection pipelines to satisfy regulatory requirements and build trust.",
    category: "AI/ML",
    tags: ["SHAP", "XAI", "Fraud Detection"],
    readingTime: "11 min",
    date: "2025-01-15",
    url: "https://medium.com/@pratikabnave97",
    featured: false,
  },
];

export function BlogSection() {
  const [posts, setPosts] = useState(blogPosts);

  useEffect(() => {
    api.getBlogs().then((data) => {
      if (data && data.length > 0) {
        setPosts(data);
      }
    });
  }, []);

  return (
    <section id="blog" className="relative py-24 sm:py-32">
      <div className="absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-green-500/5 blur-[128px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-green-400">
            Technical Writing
          </p>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Latest from{" "}
            <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              My Blog
            </span>
          </h2>
          <p className="mt-4 text-[var(--text-tertiary)]">
            Thoughts on AI engineering, ML systems, and building production-grade intelligence.
          </p>
        </motion.div>

        {/* Featured Posts */}
        <div className="mb-8 grid gap-6 md:grid-cols-2">
          {posts
            .filter((p) => p.featured)
            .map((post, i) => (
              <motion.a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <GlassCard className="h-full overflow-hidden" glow>
                  <div className="h-1 bg-gradient-to-r from-green-500 to-emerald-400" />
                  <div className="p-6 sm:p-8">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
                        <Clock className="h-3 w-3" />
                        {post.readingTime}
                      </span>
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-[var(--text-primary)] transition-colors group-hover:text-green-400">
                      {post.title}
                    </h3>
                    <p className="mb-4 text-sm text-[var(--text-tertiary)]">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="flex items-center gap-1 text-xs text-[var(--text-tertiary)]"
                          >
                            <Tag className="h-2.5 w-2.5" />
                            {tag}
                          </span>
                        ))}
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[var(--text-tertiary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green-400" />
                    </div>
                  </div>
                </GlassCard>
              </motion.a>
            ))}
        </div>

        {/* All Posts */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {posts
            .filter((p) => !p.featured)
            .map((post, i) => (
              <motion.a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group"
              >
                <GlassCard className="h-full p-5">
                  <span className="mb-2 inline-block rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[10px] font-medium text-blue-400">
                    {post.category}
                  </span>
                  <h4 className="mb-2 text-sm font-semibold text-[var(--text-primary)] transition-colors group-hover:text-blue-400 line-clamp-2">
                    {post.title}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
                    <Clock className="h-3 w-3" />
                    {post.readingTime}
                  </div>
                </GlassCard>
              </motion.a>
            ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <a
            href="https://medium.com/@pratikabnave97"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-6 py-3 text-sm font-medium text-green-400 transition-all hover:bg-green-500/20"
          >
            <BookOpen className="h-4 w-4" />
            Read All Articles on Medium
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
