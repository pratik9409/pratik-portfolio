export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  startDate: string;
  endDate: string;
  type: string;
  responsibilities: string[];
  impact: string[];
  technologies: string[];
}

export const experience: Experience[] = [
  {
    id: "doodleblue",
    company: "Doodleblue Innovations Pvt Ltd",
    role: "AI Engineer",
    location: "India, Remote",
    period: "July 2025 — Present",
    startDate: "2025-07",
    endDate: "present",
    type: "Full-time",
    responsibilities: [
      "Architected and deployed a fault-tolerant, multimodal AI sales agent (65K+ LOC) integrating GPT-4 intent classification (28 intents), Deepgram Nova-2 STT, Faster-Whisper fallback, and Playwright-driven CRM automation across 43 UI workflows",
      "Designed a 4-layer crash-resilient browser orchestration framework with custom Playwright Guard, heartbeat monitoring, idempotent restart with thread locking, and deferred command replay-queue",
      "Designed and optimised system prompts, developer prompts, response guardrails, and evaluation rubrics for GPT-4 workflows",
      "Engineered a 9-stage distributed ML orchestration pipeline using Apache Airflow (Celery Executor) processing 100K+ customer records per tenant",
      "Built a RAG-powered knowledge engine using 1,536-dimension embeddings, semantic retrieval, citation-aware context assembly, and GPT-4 answer generation",
    ],
    impact: [
      "~600ms wake-word-to-browser execution latency in live client demos",
      "Automatic recovery from Node.js instability in production",
      "Improved instruction adherence, groundedness, and response consistency across enterprise AI applications",
      "Reduced batch processing failures by >35%",
      "Reduced hallucinations in production workflows",
    ],
    technologies: [
      "Python",
      "GPT-4",
      "Deepgram",
      "Playwright",
      "Apache Airflow",
      "Celery",
      "MongoDB",
      "RAG",
      "Embeddings",
      "FastAPI",
    ],
  },
  {
    id: "sylvr",
    company: "Sylvr",
    role: "Data Scientist",
    location: "India, Remote",
    period: "May 2023 — July 2025",
    startDate: "2023-05",
    endDate: "2025-07",
    type: "Full-time",
    responsibilities: [
      "Built a transformer-based NLP pipeline to extract structured financial KPIs (revenue, EBITDA, margin trends) from unstructured analyst reports and filings",
      "Engineered a ML-driven peer company mapping API (Flask) using multi-factor similarity scoring across financial ratios, sector taxonomy, and growth profiles",
      "Developed and deployed time-series forecasting models (ARIMA, XGBoost, LSTM) for financial KPI projection on Azure ML",
      "Designed a real-time ML monitoring system tracking model drift, feature distribution shifts, and prediction confidence across 5+ production models",
    ],
    impact: [
      "Improved insight extraction accuracy by 25% across 500+ company profiles",
      "Enabled automated comparable analysis across 2,000+ public companies, reducing benchmarking time by 30%",
      "Improved forecast accuracy by 40% over baseline for quarterly business planning",
      "Reduced model degradation incidents by 40%",
    ],
    technologies: [
      "Python",
      "Transformers",
      "NLP",
      "Flask",
      "ARIMA",
      "XGBoost",
      "LSTM",
      "Azure ML",
      "FinBERT",
      "Evidently AI",
    ],
  },
  {
    id: "turing",
    company: "Turing.com",
    role: "Data Scientist",
    location: "India, Remote",
    period: "June 2022 — April 2023",
    startDate: "2022-06",
    endDate: "2023-04",
    type: "Full-time",
    responsibilities: [
      "Architected end-to-end data ingestion, validation, and transformation pipelines in Python and SQL processing 10M+ records across multiple sources",
      "Analysed 10M+ structured and semi-structured records to identify behavioural patterns and growth opportunities",
      "Developed and deployed ML solutions on AWS and Azure with model validation, monitoring, and drift detection workflows",
      "Built reusable analytics frameworks for feature engineering, statistical analysis, and automated reporting",
    ],
    impact: [
      "Improved data reliability by 35% and reduced processing time by 40%",
      "Influenced 5+ strategic product and business initiatives",
      "Improved predictive accuracy by 15%",
      "Reduced manual effort by 50% and accelerated experimentation cycles",
    ],
    technologies: [
      "Python",
      "SQL",
      "AWS",
      "Azure",
      "ML",
      "Data Pipelines",
      "Feature Engineering",
      "Statistical Analysis",
    ],
  },
  {
    id: "neoperk",
    company: "Neoperk Technologies Pvt Ltd",
    role: "Data Science Intern",
    location: "Malad, India",
    period: "July 2021 — February 2022",
    startDate: "2021-07",
    endDate: "2022-02",
    type: "Internship",
    responsibilities: [
      "Conducted spectral data analysis using clustering and dimensionality reduction for soil nutrient insights, covering 20% of the state's agricultural regions",
      "Created a high-precision crop recommendation system with 98% accuracy — deployed on AWS",
    ],
    impact: [
      "Covered 20% of state's agricultural regions",
      "98% accuracy crop recommendation system",
      "Improved model accuracy by 7% via outlier detection",
    ],
    technologies: [
      "Python",
      "Clustering",
      "Dimensionality Reduction",
      "AWS",
      "Machine Learning",
      "Scikit-learn",
    ],
  },
];
