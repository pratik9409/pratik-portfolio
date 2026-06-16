from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.dialects.postgresql import insert as pg_insert
from sqlalchemy import delete
from typing import List, Optional
from datetime import datetime

from app.models.models import Project, Blog, GitHubStats, ContactInquiry, ChatHistory
from app.schemas.schemas import ProjectCreate, BlogBase, GitHubStatsSchema, ContactInquiryCreate

# ─── Projects CRUD ──────────────────────────────
async def get_projects(db: AsyncSession) -> List[Project]:
    result = await db.execute(select(Project).order_by(Project.created_at.desc()))
    return list(result.scalars().all())

async def upsert_project(db: AsyncSession, project_in: ProjectCreate) -> Project:
    # Build insert statement
    stmt = select(Project).where(Project.id == project_in.id)
    result = await db.execute(stmt)
    db_project = result.scalar_one_or_none()

    if db_project:
        # Update existing
        for var, val in vars(project_in).items():
            setattr(db_project, var, val) if val is not None else None
    else:
        # Create new
        db_project = Project(**project_in.model_dump())
        db.add(db_project)
    
    await db.flush()
    return db_project

# ─── Blogs CRUD ─────────────────────────────────
async def get_blogs(db: AsyncSession, limit: int = 10) -> List[Blog]:
    result = await db.execute(select(Blog).order_by(Blog.pub_date.desc()).limit(limit))
    return list(result.scalars().all())

async def upsert_blog(db: AsyncSession, blog_in: BlogBase) -> Blog:
    result = await db.execute(select(Blog).where(Blog.link == blog_in.link))
    db_blog = result.scalar_one_or_none()

    if db_blog:
        # Update
        db_blog.title = blog_in.title
        db_blog.pub_date = blog_in.pub_date
        db_blog.summary = blog_in.summary
        db_blog.categories = blog_in.categories
        db_blog.author = blog_in.author
    else:
        # Create
        db_blog = Blog(**blog_in.model_dump())
        db.add(db_blog)
    
    await db.flush()
    return db_blog

# ─── GitHub Stats CRUD ──────────────────────────
async def get_github_stats(db: AsyncSession, username: str) -> Optional[GitHubStats]:
    result = await db.execute(select(GitHubStats).where(GitHubStats.username == username))
    return result.scalar_one_or_none()

async def upsert_github_stats(db: AsyncSession, stats_in: GitHubStatsSchema) -> GitHubStats:
    result = await db.execute(select(GitHubStats).where(GitHubStats.username == stats_in.username))
    db_stats = result.scalar_one_or_none()

    if db_stats:
        # Update
        db_stats.stars = stats_in.stars
        db_stats.forks = stats_in.forks
        db_stats.repos_count = stats_in.repos_count
        db_stats.contributions = stats_in.contributions
        db_stats.languages = stats_in.languages
        db_stats.updated_at = datetime.utcnow()
    else:
        # Create
        db_stats = GitHubStats(**stats_in.model_dump())
        db.add(db_stats)
    
    await db.flush()
    return db_stats

# ─── Contact CRUD ───────────────────────────────
async def create_contact_inquiry(db: AsyncSession, inquiry: ContactInquiryCreate) -> ContactInquiry:
    db_inquiry = ContactInquiry(**inquiry.model_dump())
    db.add(db_inquiry)
    await db.flush()
    return db_inquiry

# ─── Chat History CRUD ──────────────────────────
async def get_chat_history(db: AsyncSession, session_id: str, limit: int = 50) -> List[ChatHistory]:
    result = await db.execute(
        select(ChatHistory)
        .where(ChatHistory.session_id == session_id)
        .order_by(ChatHistory.timestamp.asc())
        .limit(limit)
    )
    return list(result.scalars().all())

async def add_chat_message(db: AsyncSession, session_id: str, role: str, message: str) -> ChatHistory:
    db_message = ChatHistory(session_id=session_id, role=role, message=message)
    db.add(db_message)
    await db.flush()
    return db_message
