import os
from pathlib import Path
from dotenv import load_dotenv

# Load local environment variables if present
BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")

class Settings:
    # App general settings
    PROJECT_NAME: str = "Pratik Abnave Portfolio API"
    VERSION: str = "1.0.0"
    DEBUG: bool = os.getenv("DEBUG", "False").lower() in ("true", "1", "t")
    
    # Database (Postgres)
    # Defaulting to docker service name or local host
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL", 
        "postgresql+asyncpg://portfolio:portfolio@localhost:5433/portfolio"
    )
    
    # Redis Cache
    REDIS_URL: str = os.getenv("REDIS_URL", "redis://localhost:6379/0")
    
    # Vector DB (Qdrant)
    QDRANT_URL: str = os.getenv("QDRANT_URL", "http://localhost:6333")
    QDRANT_API_KEY: str = os.getenv("QDRANT_API_KEY", "")
    
    # AI / LLM
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    
    # GitHub Integration
    GITHUB_TOKEN: str = os.getenv("GITHUB_TOKEN", "")
    GITHUB_USERNAME: str = os.getenv("GITHUB_USERNAME", "pratik9409")
    
    # Medium Integration
    MEDIUM_USERNAME: str = os.getenv("MEDIUM_USERNAME", "pratikabnave97")
    
    # Contact & SMTP Settings (optional, log on fallback)
    SMTP_HOST: str = os.getenv("SMTP_HOST", "smtp.gmail.com")
    SMTP_PORT: int = int(os.getenv("SMTP_PORT", "587"))
    SMTP_USER: str = os.getenv("SMTP_USER", "")
    SMTP_PASSWORD: str = os.getenv("SMTP_PASSWORD", "")
    CONTACT_NOTIFY_EMAIL: str = os.getenv("CONTACT_NOTIFY_EMAIL", "pratikabnave97@gmail.com")
    
    # Resume document path for parsing & RAG ingestion
    # Locate relative to the root workspace
    RESUME_PATH: str = os.getenv(
        "RESUME_PATH", 
        str(BASE_DIR.parent / "Pratik_Abnave_CV_Final.docx")
    )

settings = Settings()
