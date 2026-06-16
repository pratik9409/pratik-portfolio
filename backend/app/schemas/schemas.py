from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Dict
from datetime import datetime

# ─── Projects ───────────────────────────────────
class ProjectBase(BaseModel):
    title: str
    subtitle: Optional[str] = None
    category: List[str] = []
    problem: Optional[str] = None
    solution: Optional[str] = None
    results: List[str] = []
    technologies: List[str] = []
    architecture_highlights: List[str] = []
    github_url: Optional[str] = None
    live_url: Optional[str] = None
    featured: bool = False

class ProjectCreate(ProjectBase):
    id: str

class ProjectSchema(ProjectBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True

# ─── Blogs ──────────────────────────────────────
class BlogBase(BaseModel):
    title: str
    link: str
    pub_date: datetime
    summary: Optional[str] = None
    categories: List[str] = []
    author: str = "Pratik Abnave"

class BlogSchema(BlogBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

# ─── GitHub Stats ───────────────────────────────
class GitHubStatsSchema(BaseModel):
    username: str
    stars: int
    forks: int
    repos_count: int
    contributions: int
    languages: Dict[str, int]
    updated_at: datetime

    class Config:
        from_attributes = True

# ─── Contact Inquiries ──────────────────────────
class ContactInquiryCreate(BaseModel):
    name: str = Field(..., min_length=1)
    email: EmailStr
    company: Optional[str] = None
    message: str = Field(..., min_length=1)
    role_type: Optional[str] = None

class ContactInquiryResponse(ContactInquiryCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

# ─── Chat ───────────────────────────────────────
class ChatMessageSchema(BaseModel):
    role: str  # "user" or "assistant"
    message: str
    timestamp: Optional[datetime] = None

class ChatRequest(BaseModel):
    session_id: str
    message: str

class ChatResponse(BaseModel):
    message: str
    session_id: str
    citations: List[str] = []
    timestamp: datetime
