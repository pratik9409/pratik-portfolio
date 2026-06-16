export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string[];
  problem: string;
  solution: string;
  results: string[];
  technologies: string[];
  architectureHighlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "quantacore",
    title: "QuantaCore Financial Intelligence Platform",
    subtitle: "Temporal Knowledge Graph + Multi-Agent RAG for Investment Research",
    category: ["GenAI", "AI", "ML"],
    problem:
      "Traditional vector-based RAG systems cannot capture temporal relationships in financial data, making it impossible to perform time-aware queries across SEC filings and earnings transcripts for fixed income instruments.",
    solution:
      "Built a comprehensive financial intelligence platform with four major components: TemporalFinRAG (Neo4j knowledge graph + LangGraph hybrid RAG), FinSage (DPO fine-tuned Mistral-7B), SynergyCrew (5-agent CrewAI M&A system), and EarningsAlpha (multimodal signal fusion pipeline).",
    results: [
      "Time-aware financial fact retrieval over 10,000+ SEC filings",
      "Fine-tuned Mistral-7B on 5,000 analyst preference pairs using DPO",
      "5-agent autonomous M&A memo generation reducing research time by ~70%",
      "Backtested Sharpe ratio of ~1.4 on 3 years of NSE earnings data",
    ],
    technologies: [
      "Python",
      "LangGraph",
      "Neo4j",
      "CrewAI",
      "Mistral-7B",
      "TRL",
      "FAISS",
      "FastAPI",
      "Docker",
      "GCP",
      "W&B",
      "DPO",
      "HuggingFace",
    ],
    architectureHighlights: [
      "Neo4j temporal knowledge graph for time-aware retrieval",
      "LangGraph hybrid RAG combining graph + vector search",
      "Direct Preference Optimisation (DPO) fine-tuning pipeline",
      "CrewAI multi-agent orchestration with custom tools",
      "Multimodal fusion: Whisper audio + ViT slides + FinBERT text",
      "FastAPI deployment on GCP Cloud Run with W&B tracking",
    ],
    githubUrl: "https://github.com/pratik9409",
    featured: true,
  },
  {
    id: "fraud-detection",
    title: "AI-Powered Fraud Detection System",
    subtitle: "Real-Time Transaction Monitoring with Explainable AI",
    category: ["AI", "ML", "MLOps"],
    problem:
      "Financial institutions need real-time fraud detection that processes high-volume transaction streams with high accuracy while providing transparent, explainable decisions for regulatory compliance.",
    solution:
      "Designed a real-time fraud detection pipeline combining XGBoost, Graph Neural Networks, and Isolation Forest with SHAP-based explainability, processing 500+ transactions per minute with a live monitoring dashboard.",
    results: [
      "98.7% accuracy across 250K+ monthly transactions",
      "Reduced false positives by 32%",
      "500+ transactions/min with 95% uptime",
      "Reduced manual review by 40% with SHAP explanations",
    ],
    technologies: [
      "Python",
      "XGBoost",
      "GNN",
      "Kafka",
      "MLflow",
      "SHAP",
      "FastAPI",
      "Isolation Forest",
    ],
    architectureHighlights: [
      "Ensemble model: XGBoost + GNN + Isolation Forest",
      "Real-time Kafka streaming pipeline",
      "SHAP-enabled explainable scoring",
      "MLflow experiment tracking and model registry",
      "Live monitoring dashboard with alerting",
    ],
    githubUrl: "https://github.com/pratik9409",
    featured: true,
  },
  {
    id: "medai",
    title: "MedAI Clinical Platform",
    subtitle: "Multi-Agent Clinical AI with Medical Imaging & RAG",
    category: ["GenAI", "AI", "ML", "MLOps"],
    problem:
      "Clinical diagnosis workflows require integration of multiple data modalities (medical imaging, patient records, clinical literature) while maintaining cost-efficiency and explainability for regulatory compliance.",
    solution:
      "Architected a FHIR-integrated clinical AI platform combining Vision Transformers for medical imaging with a 3-agent LangGraph ecosystem (ClinicalBERT + GPT-4 + FAISS RAG) for clinical reasoning and documentation.",
    results: [
      "Diagnoses 10 diseases from medical imaging and patient records",
      "Reduced LLM costs by 68% with multi-agent routing",
      "Automated clinical reasoning and documentation workflows",
      "Production-grade MLOps with Evidently AI drift monitoring",
    ],
    technologies: [
      "Python",
      "LangGraph",
      "ClinicalBERT",
      "FAISS",
      "Vision Transformers",
      "GCP",
      "Docker",
      "Evidently AI",
      "GitHub Actions",
      "GPT-4",
    ],
    architectureHighlights: [
      "FHIR-integrated clinical data pipeline",
      "Vision Transformers for medical image classification",
      "3-agent LangGraph ecosystem for cost optimization",
      "FAISS RAG over clinical literature",
      "Evidently AI monitoring for model drift detection",
      "Docker + GitHub Actions CI/CD on GCP Cloud Run",
    ],
    githubUrl: "https://github.com/pratik9409",
    featured: true,
  },
  {
    id: "customer-360",
    title: "Customer360 Intelligence Platform",
    subtitle: "AI-Powered Customer Research, Competitive Intelligence, and Market Insight Engine",
    category: ["GenAI", "AI", "ML", "MLOps", "Data Engineering"],
    problem:
      "Modern companies lack a unified platform that aggregates customer sentiment, RFM behavioral features, competitive research, and predictive intelligence into a single 360-degree knowledge graph for executive natural language Q&A.",
    solution:
      "Designed a modular platform integrating DuckDB, Polars behavioral feature stores, scikit-learn segmentations, XGBoost/CatBoost churn models, Neo4j customer knowledge graphs, FAISS hybrid RAG, 5-agent pipelines, and Prometheus observability.",
    results: [
      "Aggregated and analyzed 13 unified intelligence modules in a single API",
      "Built K-Means silhouette cluster optimizations and rolling feature pipelines",
      "Automated competitor profiling and LLM sentiment/topic analysis via BERTopic",
      "Deployed Prometheus/Grafana real-time drift and metrics monitoring dashboards",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "DuckDB",
      "Polars",
      "Neo4j",
      "Redis",
      "XGBoost",
      "CatBoost",
      "LightGBM",
      "FAISS",
      "Prophet",
      "Airflow",
      "Kafka",
      "MLflow",
      "Evidently AI",
      "Prometheus",
      "Grafana",
      "Docker",
    ],
    architectureHighlights: [
      "Multi-source DuckDB ingestion & Polars feature engineering",
      "Neo4j Knowledge Graph for 360-degree customer relationship mapping",
      "LangGraph/FAISS hybrid retrieval RAG engine",
      "5-agent autonomous analysis pipeline (Research -> Strategic Insight)",
      "MLflow model registry and Evidently AI feature drift monitoring",
      "Observability: Prometheus metrics + Grafana dashboards",
    ],
    githubUrl: "https://github.com/pratik9409/customer360-intelligence-platform",
    featured: true,
  },
];

export const projectCategories = [
  "All",
  "AI",
  "ML",
  "GenAI",
  "Data Engineering",
  "MLOps",
];
