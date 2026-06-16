import { projects as fallbackProjects } from "@/data/projects";

const API_BASE_URL =
  typeof window !== "undefined" &&
  window.location.hostname !== "localhost" &&
  window.location.hostname !== "127.0.0.1"
    ? ""
    : (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000");

// Fallback blogs
const fallbackBlogs = [
  {
    id: 1,
    title: "Building Production RAG Systems: Lessons from the Trenches",
    summary: "Deep dive into designing fault-tolerant RAG pipelines with citation-aware retrieval, semantic chunking strategies, and reranking for enterprise applications.",
    categories: ["RAG", "LangChain", "Production AI"],
    pub_date: "2025-06-01",
    link: "https://medium.com/@pratikabnave97",
    author: "Pratik Abnave",
    featured: true
  },
  {
    id: 2,
    title: "Fine-Tuning LLMs with DPO: A Practical Guide",
    summary: "How I fine-tuned Mistral-7B on financial analyst preference pairs using Direct Preference Optimisation, including dataset curation and evaluation.",
    categories: ["DPO", "Fine-tuning", "Mistral"],
    pub_date: "2025-05-15",
    link: "https://medium.com/@pratikabnave97",
    author: "Pratik Abnave",
    featured: true
  },
  {
    id: 3,
    title: "Multi-Agent AI Systems with CrewAI & LangGraph",
    summary: "Orchestrating autonomous AI agents for complex financial workflows — from architecture design to production deployment.",
    categories: ["CrewAI", "LangGraph", "Agents"],
    pub_date: "2025-04-20",
    link: "https://medium.com/@pratikabnave97",
    author: "Pratik Abnave",
    featured: false
  },
  {
    id: 4,
    title: "MLOps at Scale: Monitoring Model Drift in Production",
    summary: "Real-world strategies for tracking feature distribution shifts, prediction confidence decay, and automated retraining triggers.",
    categories: ["MLOps", "Monitoring", "Evidently AI"],
    pub_date: "2025-03-10",
    link: "https://medium.com/@pratikabnave97",
    author: "Pratik Abnave",
    featured: false
  }
];

// Fallback GitHub stats
const fallbackGithub = {
  username: "pratik9409",
  stars: 200,
  forks: 60,
  repos_count: 35,
  contributions: 1200,
  languages: { "Python": 65, "TypeScript": 15, "SQL": 10, "Jupyter": 5, "Other": 5 }
};

// Helper for fetch with timeout
async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = 2500) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
}

interface DBProject {
  id: string;
  title: string;
  subtitle?: string;
  category: string[];
  problem?: string;
  solution?: string;
  results: string[];
  technologies: string[];
  architecture_highlights: string[];
  github_url?: string;
  live_url?: string;
  featured: boolean;
}

interface DBBlog {
  id?: number;
  title: string;
  summary: string;
  categories: string[];
  pub_date?: string;
  link: string;
}

export const api = {
  // Fetch projects
  async getProjects() {
    try {
      const res = await fetchWithTimeout(`${API_BASE_URL}/api/projects`);
      if (res.ok) {
        const data = await res.json();
        return data.map((p: DBProject) => ({
          id: p.id,
          title: p.title,
          subtitle: p.subtitle,
          category: p.category,
          problem: p.problem,
          solution: p.solution,
          results: p.results,
          technologies: p.technologies,
          architectureHighlights: p.architecture_highlights || [],
          githubUrl: p.github_url,
          liveUrl: p.live_url,
          featured: p.featured
        }));
      }
    } catch (e) {
      console.warn("FastAPI backend projects endpoint unreachable. Falling back to local static data.", e);
    }
    return fallbackProjects;
  },

  // Fetch blogs
  async getBlogs() {
    try {
      const res = await fetchWithTimeout(`${API_BASE_URL}/api/blogs`);
      if (res.ok) {
        const blogs = await res.json();
        // Standardize format
        return blogs.map((b: DBBlog, index: number) => ({
          id: (b.id !== undefined && b.id !== null) ? b.id.toString() : index.toString(),
          title: b.title,
          excerpt: b.summary,
          category: b.categories[0] || "Tech",
          tags: b.categories,
          readingTime: `${Math.max(5, Math.ceil(b.summary.length / 500))} min`,
          date: b.pub_date ? b.pub_date.substring(0, 10) : new Date().toISOString().substring(0, 10),
          url: b.link,
          featured: index < 2
        }));
      }
    } catch (e) {
      console.warn("FastAPI backend blogs endpoint unreachable. Falling back to local static data.", e);
    }
    return fallbackBlogs.map((b, index) => ({
      ...b,
      id: b.id.toString(),
      excerpt: b.summary,
      category: b.categories[0] || "Tech",
      tags: b.categories,
      readingTime: `${index === 0 ? "12" : index === 1 ? "15" : index === 2 ? "10" : "8"} min`,
      date: b.pub_date,
      url: b.link
    }));
  },

  // Fetch GitHub stats
  async getGithubStats() {
    try {
      const res = await fetchWithTimeout(`${API_BASE_URL}/api/github`);
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn("FastAPI backend github endpoint unreachable. Falling back to local static data.", e);
    }
    return fallbackGithub;
  },

  // Submit contact message
  async submitContact(data: { name: string; email: string; company?: string; role_type?: string; message: string }) {
    try {
      const res = await fetchWithTimeout(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      }, 5000);
      if (res.ok) {
        return await res.json();
      }
      throw new Error(`Failed to submit: ${res.status}`);
    } catch (e) {
      console.warn("FastAPI backend contact endpoint unreachable. Simulating local submission.", e);
      // Simulate submission
      await new Promise(r => setTimeout(r, 1000));
      return { status: "simulated_success" };
    }
  },

  // Chatbot conversation
  async sendMessage(message: string, sessionId: string) {
    try {
      const res = await fetchWithTimeout(`${API_BASE_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message, session_id: sessionId })
      }, 8000);
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn("FastAPI backend chat endpoint unreachable. Executing local mock fallback.", e);
    }
    return null;
  }
};
