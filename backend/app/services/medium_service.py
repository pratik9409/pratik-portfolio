import feedparser
import httpx
import logging
import re
from typing import List
from datetime import datetime, timezone
import time
from bs4 import BeautifulSoup
from app.core.config import settings
from app.schemas.schemas import BlogBase
from app.services.redis_cache import cache

logger = logging.getLogger("portfolio.medium")

class MediumService:
    def __init__(self):
        self.username = settings.MEDIUM_USERNAME
        self.feed_url = f"https://medium.com/feed/@{self.username}"

    async def fetch_blogs(self) -> List[BlogBase]:
        cache_key = f"medium_blogs:{self.username}"
        cached_data = await cache.get(cache_key)
        if cached_data:
            logger.info("Returning cached Medium blogs.")
            blogs = []
            for item in cached_data:
                item["pub_date"] = datetime.fromisoformat(item["pub_date"])
                blogs.append(BlogBase(**item))
            return blogs

        fallback_blogs = [
            BlogBase(
                title="Designing a Resilient Multi-Agent AI System",
                link="https://medium.com/@pratikabnave97/designing-resilient-multi-agent-ai-system",
                pub_date=datetime(2026, 4, 15, tzinfo=timezone.utc),
                summary="A deep dive into building production-grade multi-agent systems with LangGraph, focusing on fault-tolerance, state recovery, and cost optimization.",
                categories=["GenAI", "LangGraph", "MultiAgent", "ProductionML"],
                author="Pratik Abnave"
            ),
            BlogBase(
                title="Implementing Temporal Knowledge Graphs in Financial RAG",
                link="https://medium.com/@pratikabnave97/temporal-knowledge-graphs-rag",
                pub_date=datetime(2025, 12, 10, tzinfo=timezone.utc),
                summary="Why vector similarity search falls short for time-series rich corpora, and how mapping temporal connections in Neo4j solves the timeline retrieval problem.",
                categories=["RAG", "Neo4j", "KnowledgeGraphs", "FinTech"],
                author="Pratik Abnave"
            ),
            BlogBase(
                title="Evaluating LLM Groundedness: A Practical MLOps Workflow",
                link="https://medium.com/@pratikabnave97/evaluating-llm-groundedness",
                pub_date=datetime(2025, 8, 22, tzinfo=timezone.utc),
                summary="How to construct automated evaluation rubrics and use Evidently AI in your CI/CD pipelines to detect hallucinations in production RAG systems.",
                categories=["MLOps", "EvidentlyAI", "Hallucinations", "Testing"],
                author="Pratik Abnave"
            )
        ]

        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                res = await client.get(self.feed_url)
                if res.status_code != 200:
                    logger.warning(f"Failed to fetch Medium feed ({res.status_code}), using fallbacks.")
                    return fallback_blogs
                
                # Parse feed content
                feed = feedparser.parse(res.text)
                
                blogs = []
                for entry in feed.entries:
                    # Clean and parse publication date
                    pub_struct = entry.get("published_parsed")
                    if pub_struct:
                        pub_date = datetime.fromtimestamp(time.mktime(pub_struct), tz=timezone.utc)
                    else:
                        pub_date = datetime.now(timezone.utc)

                    # Extract summary/description and clean up html
                    html_content = entry.get("summary", "") or entry.get("content", [{"value": ""}])[0]["value"]
                    soup = BeautifulSoup(html_content, "html.parser")
                    
                    # Get the first paragraph or clean plain text
                    summary_text = ""
                    p_tags = soup.find_all("p")
                    if p_tags:
                        summary_text = p_tags[0].text
                    else:
                        summary_text = soup.get_text()[:200]
                    
                    # Truncate summary
                    if len(summary_text) > 250:
                        summary_text = summary_text[:247] + "..."
                    
                    # Extract categories
                    tags = [tag.get("term") for tag in entry.get("tags", []) if tag.get("term")]
                    if not tags:
                        tags = ["Tech", "AI"]

                    blogs.append(
                        BlogBase(
                            title=entry.get("title", "Untitled Article"),
                            link=entry.get("link", ""),
                            pub_date=pub_date,
                            summary=summary_text or "Read the full article on Medium.",
                            categories=tags[:5],
                            author=entry.get("author", "Pratik Abnave")
                        )
                    )
                
                if not blogs:
                    return fallback_blogs
                
                # Cache results for 24 hours
                cache_payload = []
                for b in blogs:
                    payload = b.model_dump()
                    payload["pub_date"] = payload["pub_date"].isoformat()
                    cache_payload.append(payload)
                await cache.set(cache_key, cache_payload, expire_seconds=86400)
                
                return blogs

        except Exception as e:
            logger.error(f"Error parsing Medium feed: {e}. Using local fallbacks.")
            return fallback_blogs

medium_service = MediumService()
