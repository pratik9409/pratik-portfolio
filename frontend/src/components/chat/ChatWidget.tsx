"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquareText,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  Minus,
} from "lucide-react";

import { api } from "@/lib/api";

interface ChatMsg {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  citations?: string[];
}

const suggestedQuestions = [
  "Tell me about Pratik",
  "What GenAI projects has he built?",
  "Explain his RAG architecture experience",
  "What cloud technologies does he use?",
  "Has he worked with LangGraph?",
  "What are his key achievements?",
];

const knowledgeBase: Record<string, string> = {
  "tell me about pratik":
    "Pratik Abnave is a 4+ year AI Engineer specializing in Generative AI systems, production LLM/RAG pipelines, and scalable MLOps architectures. He has built production RAG pipelines, fine-tuned LLMs (Mistral-7B with DPO), and designed multimodal signal fusion models. He's currently working at Doodleblue Innovations as an AI Engineer, where he architected a 65K+ LOC multimodal AI sales agent. Previously, he was a Data Scientist at Sylvr and Turing.com. He holds an MCA from Mumbai University and certifications from Oracle (GenAI), IBM, and Google.",

  "genai projects":
    "Pratik has built several notable GenAI projects:\n\n🔹 **QuantaCore Financial Intelligence Platform** — A temporal knowledge graph + LangGraph hybrid RAG system over 10,000+ SEC filings. Includes FinSage (DPO fine-tuned Mistral-7B), SynergyCrew (5-agent CrewAI system for M&A memos), and EarningsAlpha (multimodal signal fusion with Whisper + ViT + FinBERT).\n\n🔹 **MedAI Clinical Platform** — A FHIR-integrated clinical AI platform with Vision Transformers and a 3-agent LangGraph ecosystem that reduced LLM costs by 68%.\n\n🔹 **RAG-Powered Knowledge Engine** — Production RAG with 1,536-dim embeddings, semantic retrieval, and citation-aware GPT-4 generation at Doodleblue.",

  "rag architecture":
    "Pratik has deep experience with RAG architectures:\n\n🔹 **Production RAG at Doodleblue** — Built a knowledge engine using 1,536-dimension embeddings, semantic retrieval, citation-aware context assembly, and GPT-4 answer generation over enterprise documents.\n\n🔹 **TemporalFinRAG** — A Neo4j temporal knowledge graph + LangGraph hybrid RAG over 10,000+ SEC filings, enabling time-aware financial fact retrieval impossible with standard vector RAG.\n\n🔹 **MedAI FAISS RAG** — Clinical literature RAG with ClinicalBERT + GPT-4 routing for cost optimization (68% LLM cost reduction).\n\nHis RAG pipeline typically follows: Document Loader → Chunking → Embeddings → Vector Store (Qdrant/FAISS) → Retriever → Reranker → LLM → Response with citations.",

  "cloud technologies":
    "Pratik works across all major cloud platforms:\n\n☁️ **AWS** — EC2, S3, Lambda, SageMaker, ECS. Deployed crop recommendation system and ML solutions.\n☁️ **Azure** — Azure ML for time-series forecasting (ARIMA, XGBoost, LSTM). ML monitoring and drift detection.\n☁️ **GCP** — Cloud Run for FastAPI deployments, W&B tracking. Deployed EarningsAlpha and MedAI platforms.\n\nHe also has strong infrastructure skills: Docker, GitHub Actions CI/CD, Apache Airflow, and Kubernetes.",

  "langgraph":
    "Yes! Pratik has extensive LangGraph experience:\n\n🔹 **TemporalFinRAG** — Built a LangGraph hybrid RAG system combining Neo4j temporal knowledge graphs with vector search for time-aware financial queries.\n\n🔹 **MedAI Clinical Platform** — Designed a 3-agent LangGraph ecosystem (ClinicalBERT + GPT-4 + FAISS RAG) that reduced LLM costs by 68% through intelligent agent routing.\n\n🔹 **Doodleblue AI Agent** — Used LangGraph patterns for GPT-4 intent classification across 28 intents with guardrails and evaluation rubrics.\n\nHe's skilled in multi-agent orchestration, custom tool creation, and memory management with LangGraph.",

  "key achievements":
    "Here are Pratik's standout achievements:\n\n🏆 **65K+ LOC AI Agent** — Built a multimodal AI sales agent with ~600ms latency\n📊 **98.7% Accuracy** — Fraud detection across 250K+ monthly transactions\n📈 **10M+ Records** — Processed through production data pipelines\n💰 **68% Cost Reduction** — In LLM costs via multi-agent routing\n🔬 **70% Time Reduction** — In M&A research through autonomous agent memos\n📉 **40% Improvement** — In forecast accuracy for financial KPI projection\n🎯 **Sharpe Ratio ~1.4** — Backtested on 3 years of NSE earnings data\n🌾 **98% Accuracy** — Crop recommendation system covering 20% of state's agricultural regions",
};

function findResponse(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("about") || q.includes("who") || q.includes("tell me"))
    return knowledgeBase["tell me about pratik"];
  if (q.includes("genai") || q.includes("generative") || q.includes("project"))
    return knowledgeBase["genai projects"];
  if (q.includes("rag") || q.includes("retrieval"))
    return knowledgeBase["rag architecture"];
  if (q.includes("cloud") || q.includes("aws") || q.includes("azure") || q.includes("gcp"))
    return knowledgeBase["cloud technologies"];
  if (q.includes("langgraph") || q.includes("agent"))
    return knowledgeBase["langgraph"];
  if (q.includes("achievement") || q.includes("impact") || q.includes("result"))
    return knowledgeBase["key achievements"];
  if (q.includes("skill") || q.includes("tech"))
    return "Pratik's key skills include: Python, PyTorch, TensorFlow, LangChain, LangGraph, RAG, GPT-4, FastAPI, Docker, AWS, Azure, GCP, Apache Airflow, Kafka, MongoDB, PostgreSQL, and more. He specialises in GenAI, LLM Engineering, ML, Data Engineering, Cloud Architecture, and MLOps.";
  if (q.includes("experience") || q.includes("work"))
    return "Pratik has 4+ years of experience:\n\n🔹 **Doodleblue Innovations** (July 2025 - Present) — AI Engineer\n🔹 **Sylvr** (May 2023 - July 2025) — Data Scientist\n🔹 **Turing.com** (June 2022 - April 2023) — Data Scientist\n🔹 **Neoperk Technologies** (July 2021 - Feb 2022) — Data Science Intern";
  if (q.includes("education") || q.includes("degree") || q.includes("certif"))
    return "**Education:**\n🎓 MCA — Late Bhausaheb Hiray Institute, Mumbai University (2021)\n🎓 BSc IT — Nirmala Memorial Foundation College, Mumbai University (2018)\n\n**Certifications:**\n📜 Oracle Cloud Infrastructure Generative AI Certified\n📜 IBM Data Science Professional Certificate\n📜 Google Data Analytics Professional Certificate\n📜 The Interface Data Science and AWS Certification";
  return "That's a great question! I can tell you about Pratik's experience, projects, skills, education, certifications, RAG architecture experience, LangGraph work, cloud technologies, and key achievements. What would you like to know more about?";
}

let idCounter = 0;
function generateUniqueId(): string {
  return `${Date.now()}_${idCounter++}`;
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Session ID
  useEffect(() => {
    let sid = localStorage.getItem("portfolio_chat_session");
    if (!sid) {
      sid = "session_" + Math.random().toString(36).substring(2, 11);
      localStorage.setItem("portfolio_chat_session", sid);
    }
    const timer = setTimeout(() => setSessionId(sid), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("toggleChat", handler);
    return () => window.removeEventListener("toggleChat", handler);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMsg = {
      id: generateUniqueId(),
      role: "user",
      content: text.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    // Call FastAPI Backend RAG Chat
    let replyContent = "";
    let citations: string[] = [];

    try {
      const result = await api.sendMessage(text.trim(), sessionId);
      if (result && result.message) {
        replyContent = result.message;
        citations = result.citations || [];
      } else {
        // Fallback to static rule-based local answer
        replyContent = findResponse(text);
        citations = ["local_database"];
      }
    } catch {
      replyContent = findResponse(text);
      citations = ["local_database"];
    }

    const assistantMsg: ChatMsg = {
      id: generateUniqueId(),
      role: "assistant",
      content: replyContent,
      timestamp: new Date(),
      citations,
    };
    setMessages((prev) => [...prev, assistantMsg]);
    setTyping(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30 transition-shadow hover:shadow-xl hover:shadow-blue-500/40"
          >
            <MessageSquareText className="h-6 w-6" />
            {/* Pulse */}
            <span className="absolute inset-0 animate-ping rounded-full bg-blue-400/20" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed bottom-6 right-6 z-50 flex h-[600px] w-[400px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[var(--bg-secondary)]/95 shadow-2xl backdrop-blur-2xl sm:w-[420px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.06] bg-gradient-to-r from-blue-500/10 to-purple-500/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    AI Assistant
                  </h3>
                  <p className="text-xs text-green-400">● Online</p>
                </div>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => setOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-tertiary)] hover:bg-white/[0.06]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  onClick={() => {
                    setOpen(false);
                    setMessages([]);
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-tertiary)] hover:bg-white/[0.06]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center px-4">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20">
                    <Bot className="h-8 w-8 text-blue-400" />
                  </div>
                  <h4 className="mb-2 text-lg font-semibold text-[var(--text-primary)]">
                    Hi! Ask me about Pratik
                  </h4>
                  <p className="mb-6 text-sm text-[var(--text-tertiary)]">
                    I can answer questions about his experience, projects, skills, and more.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {suggestedQuestions.slice(0, 4).map((q) => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-[var(--text-secondary)] transition-colors hover:border-blue-500/30 hover:text-blue-400"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${
                    msg.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full ${
                      msg.role === "user"
                        ? "bg-blue-500/20 text-blue-400"
                        : "bg-purple-500/20 text-purple-400"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <User className="h-3.5 w-3.5" />
                    ) : (
                      <Bot className="h-3.5 w-3.5" />
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                      msg.role === "user"
                        ? "bg-blue-500/20 text-[var(--text-primary)]"
                        : "border border-white/[0.06] bg-white/[0.03] text-[var(--text-secondary)]"
                    }`}
                  >
                    <div className="whitespace-pre-line">{msg.content}</div>
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1 border-t border-white/[0.04] pt-1 text-[10px] text-[var(--text-tertiary)]">
                        <span className="font-semibold text-blue-400">Sources:</span>
                        {msg.citations.map((cite, i) => (
                          <span key={i} className="rounded bg-white/[0.05] px-1 py-0.5 font-mono">
                            {cite}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-2"
                >
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-purple-500/20 text-purple-400">
                    <Bot className="h-3.5 w-3.5" />
                  </div>
                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] px-4 py-3">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="h-2 w-2 rounded-full bg-blue-400/60"
                          animate={{ y: [0, -6, 0] }}
                          transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            delay: i * 0.15,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Questions (when has messages) */}
            {messages.length > 0 && messages.length < 6 && (
              <div className="border-t border-white/[0.04] px-4 py-2">
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                  {suggestedQuestions
                    .filter(
                      (q) => !messages.some((m) => m.content === q)
                    )
                    .slice(0, 3)
                    .map((q) => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        className="flex-shrink-0 rounded-full border border-white/[0.06] bg-white/[0.02] px-3 py-1 text-[10px] text-[var(--text-tertiary)] transition-colors hover:border-blue-500/20 hover:text-blue-400"
                      >
                        {q}
                      </button>
                    ))}
                </div>
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-white/[0.06] p-4"
            >
              <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2 focus-within:border-blue-500/50">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Pratik..."
                  className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-tertiary)] outline-none"
                  disabled={typing}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400 transition-colors hover:bg-blue-500/30 disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
