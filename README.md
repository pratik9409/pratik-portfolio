# Pratik Abnave — AI Portfolio Platform

Ultra-premium AI-powered portfolio platform built to showcase expertise in AI/ML, LLM Engineering, GenAI, RAG Systems, MLOps, Data Engineering, and Cloud Architecture.

## 🚀 Tech Stack

### Frontend
- **Next.js 15** App Router + React 19 + TypeScript
- **TailwindCSS** v4 + Custom Design System
- **Three.js** — Interactive particle background
- **Framer Motion** — Page transitions & animations
- **Recharts** — Skills radar & GitHub analytics
- **Zustand** — State management
- **next-themes** — Dark/Light mode

### Backend (Phase 2)
- **FastAPI** — High-performance Python API
- **PostgreSQL** — Persistent storage
- **Redis** — Caching & sessions
- **Qdrant** — Vector database for RAG

### AI Layer (Phase 2)
- **OpenAI GPT-4** — Chat assistant
- **LangChain + LangGraph** — RAG orchestration
- **Hybrid Retrieval** — Vector + keyword search

### Infrastructure (Phase 3)
- **Docker** — Containerized deployment
- **GitHub Actions** — CI/CD pipeline
- **AWS ECS Fargate** — Production hosting

## 📦 Quick Start

```bash
# Install dependencies
cd frontend
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
├── frontend/           # Next.js 15 application
│   ├── src/
│   │   ├── app/        # App Router pages
│   │   ├── components/ # React components
│   │   ├── data/       # Static data layer
│   │   ├── hooks/      # Custom React hooks
│   │   ├── lib/        # Utilities
│   │   └── store/      # Zustand store
│   └── public/         # Static assets
├── backend/            # FastAPI application
│   └── app/
├── infra/              # Docker + Terraform
└── README.md
```

## 🎨 Features

- 🌊 **Three.js particle background** with floating orbs
- 🪟 **Glassmorphic UI** with premium glass cards
- 🌓 **Dark/Light mode** toggle
- 📊 **Interactive skills radar** chart
- 📋 **Expandable experience timeline**
- 🃏 **Project showcase** with modal details
- 🤖 **AI Chat widget** with pre-built knowledge base
- 📱 **Fully responsive** (mobile, tablet, desktop)
- 🔍 **SEO optimized** (JSON-LD, Open Graph, Twitter Cards)

## 📋 Phases

| Phase | Status | Scope |
|-------|--------|-------|
| Phase 1 | ✅ Complete | Frontend + UI + Animations + Static Data |
| Phase 2 | 🔄 Planned | Backend + RAG + AI Assistant + APIs |
| Phase 3 | 🔄 Planned | Docker + CI/CD + AWS + Monitoring |
