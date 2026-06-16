"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { profile } from "@/data/profile";
import {
  Download,
  Calendar,
  Mail,
  Send,
  User,
  Building2,
  MessageSquare,
  CheckCircle,
  Briefcase,
} from "lucide-react";

import { api } from "@/lib/api";

export function RecruiterSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    
    try {
      await api.submitContact({
        name: formState.name,
        email: formState.email,
        company: formState.company,
        role_type: formState.role,
        message: formState.message
      });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setFormState({ name: "", email: "", company: "", role: "", message: "" });
    } catch (err) {
      console.error("Submission error", err);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="absolute left-1/2 bottom-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-500/5 blur-[128px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-indigo-400">
            Let&apos;s Connect
          </p>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Ready to Work{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              Together?
            </span>
          </h2>
          <p className="mt-4 text-[var(--text-tertiary)]">
            Whether you&apos;re hiring, collaborating, or just want to chat — I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Left side - Quick actions */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4 lg:col-span-2"
          >
            {/* Download Resume */}
            <a href={profile.resumeUrl} download>
              <GlassCard className="group flex items-center gap-4 p-5" glow>
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-400 transition-transform group-hover:scale-110">
                  <Download className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">
                    Download Resume
                  </h3>
                  <p className="text-sm text-[var(--text-tertiary)]">
                    Get my latest CV in PDF format
                  </p>
                </div>
              </GlassCard>
            </a>

            {/* Schedule Meeting */}
            <GlassCard className="group flex items-center gap-4 p-5" glow>
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 text-green-400 transition-transform group-hover:scale-110">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">
                  Schedule a Meeting
                </h3>
                <p className="text-sm text-[var(--text-tertiary)]">
                  Book a time on my calendar
                </p>
              </div>
            </GlassCard>

            {/* Email */}
            <a href={`mailto:${profile.email}`}>
              <GlassCard className="group flex items-center gap-4 p-5" glow>
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 text-orange-400 transition-transform group-hover:scale-110">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">
                    Email Me
                  </h3>
                  <p className="text-sm text-[var(--text-tertiary)]">
                    {profile.email}
                  </p>
                </div>
              </GlassCard>
            </a>

            {/* Info Card */}
            <GlassCard className="p-5" hover={false}>
              <h4 className="mb-3 text-sm font-semibold text-[var(--text-secondary)]">
                Currently Available For
              </h4>
              <div className="space-y-2">
                {[
                  "Full-time AI/ML Engineering roles",
                  "GenAI / LLM Engineering positions",
                  "Technical consulting & advisory",
                  "Open source collaboration",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm text-[var(--text-tertiary)]"
                  >
                    <CheckCircle className="h-3.5 w-3.5 text-green-400" />
                    {item}
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <GlassCard className="p-6 sm:p-8" hover={false}>
              <h3 className="mb-6 text-xl font-semibold text-[var(--text-primary)]">
                Send a Message
              </h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
                    <CheckCircle className="h-8 w-8 text-green-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-[var(--text-primary)]">
                    Message Sent!
                  </h4>
                  <p className="mt-2 text-sm text-[var(--text-tertiary)]">
                    Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)]">
                        <User className="h-3.5 w-3.5" />
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-tertiary)] outline-none transition-colors focus:border-blue-500/50 focus:bg-white/[0.05]"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)]">
                        <Mail className="h-3.5 w-3.5" />
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-tertiary)] outline-none transition-colors focus:border-blue-500/50 focus:bg-white/[0.05]"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)]">
                        <Building2 className="h-3.5 w-3.5" />
                        Company
                      </label>
                      <input
                        type="text"
                        value={formState.company}
                        onChange={(e) =>
                          setFormState({ ...formState, company: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-tertiary)] outline-none transition-colors focus:border-blue-500/50 focus:bg-white/[0.05]"
                        placeholder="Company name"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)]">
                        <Briefcase className="h-3.5 w-3.5" />
                        Role Type
                      </label>
                      <select
                        value={formState.role}
                        onChange={(e) =>
                          setFormState({ ...formState, role: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-blue-500/50 focus:bg-white/[0.05]"
                      >
                        <option value="">Select role type</option>
                        <option value="fulltime">Full-time</option>
                        <option value="contract">Contract</option>
                        <option value="consulting">Consulting</option>
                        <option value="collaboration">Collaboration</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)]">
                      <MessageSquare className="h-3.5 w-3.5" />
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      className="w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-tertiary)] outline-none transition-colors focus:border-blue-500/50 focus:bg-white/[0.05]"
                      placeholder="Tell me about the opportunity..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-xl hover:shadow-blue-500/30 disabled:opacity-60"
                  >
                    {sending ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
