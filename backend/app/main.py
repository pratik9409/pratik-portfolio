import logging
from datetime import datetime
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.config import settings
from app.core.database import get_db, Base, engine
from app.core.logging import setup_logging # Will create this next
from app.models.models import Project, Blog, GitHubStats
from app.schemas.schemas import (
    ProjectSchema, ProjectCreate,
    BlogSchema, BlogBase,
    GitHubStatsSchema,
    ContactInquiryCreate, ContactInquiryResponse,
    ChatRequest, ChatResponse
)
from app.api import crud
from app.services.redis_cache import cache
from app.services.github_service import github_service
from app.services.medium_service import medium_service
from app.services.rag_service import rag_service

# Setup logging
setup_logging()
logger = logging.getLogger("portfolio.main")

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Backend API for AI Portfolio Platform with RAG-powered assistant",
    version=settings.VERSION,
)

# CORS Middleware configurations
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5000",
        "https://pratik-abnave.dev",
        "*", # Fallback wildcard for local testing
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

async def send_contact_notification(name: str, email: str, company: str, message: str, role_type: str):
    subject = f"Portfolio Inquiry from {name}"
    body = (
        f"You have a new portfolio contact inquiry!\n\n"
        f"Name: {name}\n"
        f"Email: {email}\n"
        f"Company: {company or 'Not provided'}\n"
        f"Role Type: {role_type or 'Not specified'}\n\n"
        f"Message:\n{message}\n"
    )
    
    if not settings.SMTP_USER or not settings.SMTP_PASSWORD:
        logger.info(f"[SIMULATED SMTP EMAIL]\nTo: {settings.CONTACT_NOTIFY_EMAIL}\nSubject: {subject}\nBody:\n{body}")
        return
        
    try:
        import aiosmtplib
        from email.mime.text import MIMEText
        
        msg = MIMEText(body)
        msg["Subject"] = subject
        msg["From"] = settings.SMTP_USER
        msg["To"] = settings.CONTACT_NOTIFY_EMAIL
        
        await aiosmtplib.send(
            msg,
            hostname=settings.SMTP_HOST,
            port=settings.SMTP_PORT,
            username=settings.SMTP_USER,
            password=settings.SMTP_PASSWORD,
            use_tls=settings.SMTP_PORT == 465,
            start_tls=settings.SMTP_PORT == 587
        )
        logger.info("Email notification sent successfully.")
    except Exception as e:
        logger.error(f"Failed to send email notification: {e}")

async def seed_database(db: AsyncSession):
    """Seed base projects and stats into database"""
    try:
        # 1. Seed Projects
        logger.info("Upserting default projects database...")
        default_projects = [
            ProjectCreate(
                id="quantacore",
                title="QuantaCore Financial Intelligence Platform",
                subtitle="Temporal Knowledge Graph + Multi-Agent RAG for Investment Research",
                category=["GenAI", "AI", "ML"],
                problem="Traditional vector-based RAG systems cannot capture temporal relationships in financial data, making it impossible to perform time-aware queries across SEC filings and earnings transcripts.",
                solution="Built a comprehensive financial intelligence platform with Neo4j temporal knowledge graph, LangGraph hybrid RAG, FinSage (DPO fine-tuned Mistral-7B), SynergyCrew (5-agent M&A system), and EarningsAlpha signal fusion pipeline.",
                results=[
                    "Time-aware financial fact retrieval over 10,000+ SEC filings",
                    "Fine-tuned Mistral-7B on 5,000 analyst preference pairs using DPO",
                    "5-agent autonomous M&A memo generation reducing research time by ~70%",
                    "Backtested Sharpe ratio of ~1.4 on 3 years of NSE earnings data"
                ],
                technologies=["Python", "LangGraph", "Neo4j", "CrewAI", "Mistral-7B", "DPO", "FastAPI", "Docker", "GCP"],
                architecture_highlights=[
                    "Neo4j temporal knowledge graph for time-aware retrieval",
                    "LangGraph hybrid RAG combining graph + vector search",
                    "Direct Preference Optimisation (DPO) fine-tuning pipeline",
                    "CrewAI multi-agent orchestration with custom tools",
                    "FastAPI deployment on GCP Cloud Run with W&B tracking"
                ],
                github_url="https://github.com/pratik9409",
                live_url="http://localhost:5000",
                featured=True
            ),
            ProjectCreate(
                id="fraud-detection",
                title="AI-Powered Fraud Detection System",
                subtitle="Real-Time Transaction Monitoring with Explainable AI",
                category=["AI", "ML", "MLOps"],
                problem="Financial institutions need real-time fraud detection that processes high-volume transaction streams with high accuracy while providing transparent, explainable decisions for regulatory compliance.",
                solution="Designed a real-time fraud detection pipeline combining XGBoost, Graph Neural Networks, and Isolation Forest with SHAP-based explainability, processing 500+ transactions per minute with a live monitoring dashboard.",
                results=[
                    "98.7% accuracy across 250K+ monthly transactions",
                    "Reduced false positives by 32%",
                    "500+ transactions/min with 95% uptime",
                    "Reduced manual review by 40% with SHAP explanations"
                ],
                technologies=["Python", "XGBoost", "GNN", "Kafka", "MLflow", "SHAP", "FastAPI", "Isolation Forest"],
                architecture_highlights=[
                    "Ensemble model: XGBoost + GNN + Isolation Forest",
                    "Real-time Kafka streaming pipeline",
                    "SHAP-enabled explainable scoring",
                    "MLflow experiment tracking and model registry",
                    "Live monitoring dashboard with alerting"
                ],
                github_url="https://github.com/pratik9409",
                live_url="http://localhost:5000",
                featured=True
            ),
            ProjectCreate(
                id="medai",
                title="MedAI Clinical Platform",
                subtitle="Multi-Agent Clinical AI with Medical Imaging & RAG",
                category=["GenAI", "AI", "ML", "MLOps"],
                problem="Clinical diagnosis workflows require integration of multiple data modalities (medical imaging, patient records, clinical literature) while maintaining cost-efficiency and explainability for regulatory compliance.",
                solution="Architected a FHIR-integrated clinical AI platform combining Vision Transformers for medical imaging with a 3-agent LangGraph ecosystem (ClinicalBERT + GPT-4 + FAISS RAG) for clinical reasoning and documentation.",
                results=[
                    "Diagnoses 10 diseases from medical imaging and patient records",
                    "Reduced LLM costs by 68% with multi-agent routing",
                    "Automated clinical reasoning and documentation workflows",
                    "Production-grade MLOps with Evidently AI drift monitoring"
                ],
                technologies=["Python", "LangGraph", "ClinicalBERT", "FAISS", "Vision Transformers", "GCP", "Docker", "Evidently AI", "GitHub Actions", "GPT-4"],
                architecture_highlights=[
                    "FHIR-integrated clinical data pipeline",
                    "Vision Transformers for medical image classification",
                    "3-agent LangGraph ecosystem for cost optimization",
                    "FAISS RAG over clinical literature",
                    "Evidently AI monitoring for model drift detection"
                ],
                github_url="https://github.com/pratik9409",
                live_url="http://localhost:5000",
                featured=True
            ),
            ProjectCreate(
                id="customer-360",
                title="Customer360 Intelligence Platform",
                subtitle="AI-Powered Customer Research, Competitive Intelligence, and Market Insight Engine",
                category=["GenAI", "AI", "ML", "MLOps", "Data Engineering"],
                problem="Modern companies lack a unified platform that aggregates customer sentiment, RFM behavioral features, competitive research, and predictive intelligence into a single 360-degree knowledge graph for executive natural language Q&A.",
                solution="Designed a modular platform integrating DuckDB, Polars behavioral feature stores, scikit-learn segmentations, XGBoost/CatBoost churn models, Neo4j customer knowledge graphs, FAISS hybrid RAG, 5-agent pipelines, and Prometheus observability.",
                results=[
                    "Aggregated and analyzed 13 unified intelligence modules in a single API",
                    "Built K-Means silhouette cluster optimizations and rolling feature pipelines",
                    "Automated competitor profiling and LLM sentiment/topic analysis via BERTopic",
                    "Deployed Prometheus/Grafana real-time drift and metrics monitoring dashboards"
                ],
                technologies=[
                    "Python", "FastAPI", "PostgreSQL", "DuckDB", "Polars", "Neo4j", "Redis", 
                    "XGBoost", "CatBoost", "LightGBM", "FAISS", "Prophet", "Airflow", "Kafka", 
                    "MLflow", "Evidently AI", "Prometheus", "Grafana", "Docker"
                ],
                architecture_highlights=[
                    "Multi-source DuckDB ingestion & Polars feature engineering",
                    "Neo4j Knowledge Graph for 360-degree customer relationship mapping",
                    "LangGraph/FAISS hybrid retrieval RAG engine",
                    "5-agent autonomous analysis pipeline (Research -> Strategic Insight)",
                    "MLflow model registry and Evidently AI feature drift monitoring",
                    "Observability: Prometheus metrics + Grafana dashboards"
                ],
                github_url="https://github.com/pratik9409/customer360-intelligence-platform",
                live_url="http://localhost:5000",
                featured=True
            )
        ]
        for p in default_projects:
            await crud.upsert_project(db, p)
        await db.commit()
        logger.info("Default projects database seeded/updated successfully.")
    except Exception as e:
        logger.error(f"Error seeding database: {e}")

@app.on_event("startup")
async def startup_event():
    # 1. Initialize Tables (in development we create tables dynamically on startup if no alembic is used)
    # We will still support Alembic migrations, but direct engine creation ensures a friction-free local setup!
    try:
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        logger.info("Database tables initialized successfully.")
    except Exception as e:
        logger.error(f"Failed to initialize database tables: {e}")

    # Connect Redis
    await cache.connect()

    # Seed initial DB
    async with AsyncSessionLocal() as db:
        await seed_database(db)

    # Initialize Qdrant and ingest resume for RAG
    await rag_service.initialize_vector_store()

# Duplicate helper for SessionMaker to avoid circular import issues
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import AsyncSessionLocal

@app.on_event("shutdown")
async def shutdown_event():
    await cache.close()

# ─── API Routes ─────────────────────────────────

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "version": settings.VERSION,
        "database": "connected" if engine else "disconnected",
        "redis": "connected" if cache._connected else "disconnected",
        "rag_service": "active" if rag_service._is_active else "inactive"
    }

@app.get("/api/projects", response_model=List[ProjectSchema])
async def get_projects(db: AsyncSession = Depends(get_db)):
    db_projects = await crud.get_projects(db)
    return db_projects

@app.get("/api/blogs", response_model=List[BlogSchema])
async def get_blogs(db: AsyncSession = Depends(get_db)):
    # 1. Try fetching live Blogs (which caches them internally)
    live_blogs = await medium_service.fetch_blogs()
    
    # 2. Write them to SQL DB for redundancy and fallback
    for blog in live_blogs:
        try:
            await crud.upsert_blog(db, blog)
        except Exception as e:
            logger.warning(f"Failed to save blog to PostgreSQL: {e}")
    await db.commit()

    # 3. Read back ordered list from DB
    db_blogs = await crud.get_blogs(db)
    return db_blogs

@app.get("/api/github", response_model=GitHubStatsSchema)
async def get_github_stats(db: AsyncSession = Depends(get_db)):
    # 1. Try to fetch live GitHub stats (this caches them internally for 24h)
    live_stats = await github_service.fetch_user_stats()
    
    # 2. Write to PostgreSQL for redundancy and fallback
    try:
        await crud.upsert_github_stats(db, live_stats)
        await db.commit()
    except Exception as e:
        logger.warning(f"Failed to save GitHub stats to PostgreSQL: {e}")
        
    # 3. Read back from database
    db_stats = await crud.get_github_stats(db, settings.GITHUB_USERNAME)
    if db_stats:
        return db_stats
    return live_stats

@app.post("/api/contact", response_model=ContactInquiryResponse, status_code=status.HTTP_201_CREATED)
async def create_contact(inquiry: ContactInquiryCreate, db: AsyncSession = Depends(get_db)):
    try:
        # 1. Save to DB
        db_inquiry = await crud.create_contact_inquiry(db, inquiry)
        await db.commit()
        await db.refresh(db_inquiry)
        
        # 2. Trigger async email alerts
        await send_contact_notification(
            name=inquiry.name,
            email=inquiry.email,
            company=inquiry.company,
            message=inquiry.message,
            role_type=inquiry.role_type
        )
        
        return db_inquiry
    except Exception as e:
        logger.error(f"Contact form submission failed: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Inquiry could not be saved."
        )

@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest, db: AsyncSession = Depends(get_db)):
    try:
        # 1. Fetch chat history for session context
        history = await crud.get_chat_history(db, request.session_id)
        chat_context = [(msg.role, msg.message) for msg in history]
        
        # 2. Call RAG chatbot
        response_text, citations = await rag_service.chat(request.message, chat_context)
        
        # 3. Write user and assistant messages to SQL DB
        await crud.add_chat_message(db, request.session_id, "user", request.message)
        await crud.add_chat_message(db, request.session_id, "assistant", response_text)
        await db.commit()
        
        return ChatResponse(
            message=response_text,
            session_id=request.session_id,
            citations=citations,
            timestamp=datetime.utcnow()
        )
    except Exception as e:
        logger.error(f"Chat response generation failed: {e}")
        # Return fallback chatbot response from python layer
        ans, cites = rag_service._fallback_chat(request.message)
        return ChatResponse(
            message=ans,
            session_id=request.session_id,
            citations=cites,
            timestamp=datetime.utcnow()
        )
