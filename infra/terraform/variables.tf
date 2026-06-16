variable "aws_region" {
  type        = string
  description = "AWS Deployment Region"
  default     = "ap-south-1"
}

variable "project_name" {
  type        = string
  description = "Project name prefix"
  default     = "pratik-portfolio"
}

variable "environment" {
  type        = string
  description = "Application Environment"
  default     = "production"
}

variable "db_password" {
  type        = string
  description = "PostgreSQL Master Password"
  sensitive   = true
  default     = "SuperSecretPassword123"
}

variable "openai_api_key" {
  type        = string
  description = "OpenAI API Key for RAG chatbot"
  sensitive   = true
  default     = ""
}

variable "qdrant_cloud_url" {
  type        = string
  description = "Qdrant Vector DB url"
  default     = "http://localhost:6333"
}

variable "ecr_backend_image" {
  type        = string
  description = "ECR Repository URL for backend container"
  default     = "305584157457.dkr.ecr.ap-south-1.amazonaws.com/portfolio-backend"
}

variable "ecr_frontend_image" {
  type        = string
  description = "ECR Repository URL for frontend container"
  default     = "305584157457.dkr.ecr.ap-south-1.amazonaws.com/portfolio-frontend"
}

variable "domain_name" {
  type        = string
  description = "Apex domain name for DNS config"
  default     = "pratik-abnave.dev"
}
