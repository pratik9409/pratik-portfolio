import json
import logging
from typing import Any, Optional
import redis.asyncio as aioredis
from app.core.config import settings

logger = logging.getLogger("portfolio.redis")

class RedisCache:
    def __init__(self):
        self.redis_url = settings.REDIS_URL
        self.client: Optional[aioredis.Redis] = None
        self._connected = False

    async def connect(self):
        try:
            self.client = aioredis.from_url(self.redis_url, encoding="utf-8", decode_responses=True)
            # Test ping
            await self.client.ping()
            self._connected = True
            logger.info("Connected to Redis successfully.")
        except Exception as e:
            logger.error(f"Failed to connect to Redis at {self.redis_url}: {e}")
            self.client = None
            self._connected = False

    async def get(self, key: str) -> Optional[Any]:
        if not self._connected or not self.client:
            return None
        try:
            val = await self.client.get(key)
            if val:
                return json.loads(val)
        except Exception as e:
            logger.warning(f"Error reading from Redis key '{key}': {e}")
        return None

    async def set(self, key: str, value: Any, expire_seconds: int = 3600) -> bool:
        if not self._connected or not self.client:
            return False
        try:
            val_str = json.dumps(value)
            await self.client.set(key, val_str, ex=expire_seconds)
            return True
        except Exception as e:
            logger.warning(f"Error writing to Redis key '{key}': {e}")
        return False

    async def delete(self, key: str) -> bool:
        if not self._connected or not self.client:
            return False
        try:
            await self.client.delete(key)
            return True
        except Exception as e:
            logger.warning(f"Error deleting Redis key '{key}': {e}")
        return False

    async def close(self):
        if self.client:
            await self.client.aclose()
            logger.info("Redis connection closed.")

cache = RedisCache()
