export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  university: string;
  year: string;
  icon: string;
}

export const education: Education[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications",
    field: "MCA",
    institution: "Late Bhausaheb Hiray Institute of Computer Application",
    university: "Mumbai University",
    year: "2021",
    icon: "graduation-cap",
  },
  {
    id: "bsc",
    degree: "Bachelor of Science",
    field: "Information Technology",
    institution: "Nirmala Memorial Foundation College",
    university: "Mumbai University",
    year: "2018",
    icon: "book-open",
  },
];

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  description: string;
  icon: string;
}

export const certifications: Certification[] = [
  {
    id: "oracle-genai",
    title: "Oracle Cloud Infrastructure Generative AI Certified",
    issuer: "Oracle",
    description:
      "Covering RAG architectures, embedding pipelines, and LLM deployment on cloud infrastructure",
    icon: "cloud",
  },
  {
    id: "ibm-ds",
    title: "IBM Data Science Professional Certificate",
    issuer: "IBM",
    description: "Professional certification in data science methodologies and tools",
    icon: "bar-chart",
  },
  {
    id: "google-da",
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    description: "Professional certification in data analytics and visualization",
    icon: "trending-up",
  },
  {
    id: "interface-aws",
    title: "The Interface Data Science and AWS Certification",
    issuer: "The Interface",
    description: "Data science and AWS cloud computing certification",
    icon: "server",
  },
];
