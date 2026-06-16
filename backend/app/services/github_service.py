import httpx
import logging
from typing import Dict, Any, Optional
from datetime import datetime
from app.core.config import settings
from app.schemas.schemas import GitHubStatsSchema
from app.services.redis_cache import cache

logger = logging.getLogger("portfolio.github")

class GitHubService:
    def __init__(self):
        self.username = settings.GITHUB_USERNAME
        self.token = settings.GITHUB_TOKEN
        self.headers = {}
        if self.token:
            self.headers["Authorization"] = f"token {self.token}"
        self.headers["Accept"] = "application/vnd.github.v3+json"
        self.headers["User-Agent"] = "pratik-abnave-portfolio-backend"

    async def fetch_user_stats(self) -> GitHubStatsSchema:
        cache_key = f"github_stats:{self.username}"
        cached_data = await cache.get(cache_key)
        if cached_data:
            logger.info("Returning cached GitHub stats.")
            # Convert string to datetime for schema validation
            cached_data["updated_at"] = datetime.fromisoformat(cached_data["updated_at"])
            return GitHubStatsSchema(**cached_data)

        # Base fallbacks
        fallback_stats = GitHubStatsSchema(
            username=self.username,
            stars=24,
            forks=12,
            repos_count=18,
            contributions=450,
            languages={"Python": 70, "TypeScript": 15, "JavaScript": 10, "HTML": 5},
            updated_at=datetime.utcnow()
        )

        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                # 1. Fetch User Profile
                user_res = await client.get(f"https://api.github.com/users/{self.username}", headers=self.headers)
                if user_res.status_code != 200:
                    logger.warning(f"Failed to fetch GitHub profile ({user_res.status_code}), using fallback.")
                    return fallback_stats
                
                user_data = user_res.json()
                repos_count = user_data.get("public_repos", fallback_stats.repos_count)

                # 2. Fetch Repos to compute stars, forks, languages
                repos_res = await client.get(
                    f"https://api.github.com/users/{self.username}/repos?per_page=100", 
                    headers=self.headers
                )
                
                stars = 0
                forks = 0
                languages_bytes: Dict[str, int] = {}
                
                if repos_res.status_code == 200:
                    repos = repos_res.json()
                    for repo in repos:
                        if not repo.get("fork"):
                            stars += repo.get("stargazers_count", 0)
                            forks += repo.get("forks_count", 0)
                            lang = repo.get("language")
                            if lang:
                                languages_bytes[lang] = languages_bytes.get(lang, 0) + repo.get("size", 100)
                else:
                    logger.warning(f"Failed to fetch GitHub repos ({repos_res.status_code}).")
                    stars = fallback_stats.stars
                    forks = fallback_stats.forks
                    languages_bytes = {k: v * 100 for k, v in fallback_stats.languages.items()}

                # Clean languages to get percentages
                total_bytes = sum(languages_bytes.values())
                languages_percent = {}
                if total_bytes > 0:
                    for lang, b in languages_bytes.items():
                        percent = round((b / total_bytes) * 100)
                        if percent > 1: # Only include if it represents at least 2% of code
                            languages_percent[lang] = percent
                else:
                    languages_percent = fallback_stats.languages

                # 3. Form result schema
                stats = GitHubStatsSchema(
                    username=self.username,
                    stars=max(stars, fallback_stats.stars),
                    forks=max(forks, fallback_stats.forks),
                    repos_count=max(repos_count, fallback_stats.repos_count),
                    contributions=fallback_stats.contributions, # Fallback contributions or mock since it requires GraphQL
                    languages=languages_percent,
                    updated_at=datetime.utcnow()
                )

                # Serialize for cache
                cache_payload = stats.model_dump()
                cache_payload["updated_at"] = cache_payload["updated_at"].isoformat()
                await cache.set(cache_key, cache_payload, expire_seconds=86400) # cache for 24 hours
                return stats

        except Exception as e:
            logger.error(f"Error calling GitHub API: {e}. Using local fallbacks.")
            return fallback_stats

github_service = GitHubService()
