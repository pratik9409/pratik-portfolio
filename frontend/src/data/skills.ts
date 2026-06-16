export interface SkillCategory {
  name: string;
  shortName: string;
  proficiency: number;
  skills: Skill[];
}

export interface Skill {
  name: string;
  icon?: string;
  proficiency: number;
}

export const skillCategories: SkillCategory[] = [
  {
    name: "AI / ML",
    shortName: "AI/ML",
    proficiency: 95,
    skills: [
      { name: "PyTorch", proficiency: 92 },
      { name: "TensorFlow", proficiency: 90 },
      { name: "Scikit-learn", proficiency: 95 },
      { name: "XGBoost", proficiency: 93 },
      { name: "Transformers", proficiency: 90 },
      { name: "Computer Vision", proficiency: 85 },
      { name: "NLP", proficiency: 92 },
      { name: "Time Series", proficiency: 88 },
    ],
  },
  {
    name: "LLM Engineering",
    shortName: "LLM",
    proficiency: 93,
    skills: [
      { name: "LangChain", proficiency: 95 },
      { name: "LangGraph", proficiency: 93 },
      { name: "LlamaIndex", proficiency: 88 },
      { name: "RAG", proficiency: 95 },
      { name: "Prompt Engineering", proficiency: 95 },
      { name: "Fine-tuning (DPO/TRL)", proficiency: 90 },
      { name: "HuggingFace", proficiency: 92 },
      { name: "AI Agents", proficiency: 90 },
    ],
  },
  {
    name: "Data Science",
    shortName: "DS",
    proficiency: 92,
    skills: [
      { name: "Python", proficiency: 97 },
      { name: "SQL", proficiency: 95 },
      { name: "Statistical Analysis", proficiency: 90 },
      { name: "Feature Engineering", proficiency: 92 },
      { name: "SHAP / Explainability", proficiency: 88 },
      { name: "Tableau", proficiency: 85 },
      { name: "Streamlit", proficiency: 90 },
      { name: "W&B / MLflow", proficiency: 88 },
    ],
  },
  {
    name: "Data Engineering",
    shortName: "DE",
    proficiency: 88,
    skills: [
      { name: "Apache Spark", proficiency: 85 },
      { name: "Apache Airflow", proficiency: 90 },
      { name: "Kafka", proficiency: 82 },
      { name: "Snowflake", proficiency: 85 },
      { name: "MongoDB", proficiency: 90 },
      { name: "PostgreSQL", proficiency: 88 },
      { name: "BigQuery", proficiency: 85 },
      { name: "Data Pipelines", proficiency: 92 },
    ],
  },
  {
    name: "Cloud & DevOps",
    shortName: "Cloud",
    proficiency: 87,
    skills: [
      { name: "AWS", proficiency: 88 },
      { name: "Azure", proficiency: 85 },
      { name: "GCP", proficiency: 87 },
      { name: "Docker", proficiency: 92 },
      { name: "GitHub Actions", proficiency: 90 },
      { name: "CI/CD", proficiency: 88 },
      { name: "FastAPI", proficiency: 95 },
      { name: "Flask", proficiency: 88 },
    ],
  },
  {
    name: "MLOps",
    shortName: "MLOps",
    proficiency: 89,
    skills: [
      { name: "MLflow", proficiency: 90 },
      { name: "Evidently AI", proficiency: 88 },
      { name: "W&B", proficiency: 85 },
      { name: "Model Monitoring", proficiency: 90 },
      { name: "Drift Detection", proficiency: 88 },
      { name: "A/B Testing", proficiency: 82 },
      { name: "Model Registry", proficiency: 88 },
      { name: "Guardrails", proficiency: 90 },
    ],
  },
];

export const radarData = skillCategories.map((cat) => ({
  category: cat.shortName,
  value: cat.proficiency,
  fullMark: 100,
}));

export const technologyTags = [
  "Python",
  "SQL",
  "FastAPI",
  "Docker",
  "AWS",
  "Azure",
  "LangChain",
  "LangGraph",
  "Qdrant",
  "MongoDB",
  "PostgreSQL",
  "Airflow",
  "Spark",
  "Kafka",
  "TensorFlow",
  "PyTorch",
];
