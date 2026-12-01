import logging
import urllib.parse
import urllib.request
import json
from typing import List, Dict, Any, Optional
from app.config import settings

logger = logging.getLogger(__name__)

class YouTubeService:
    """
    YouTube Data API v3 Client with safe fallback handling for quotas,
    missing keys, and network timeouts.
    """

    @staticmethod
    async def search_youtube_videos(
        query: str,
        max_results: int = 8,
        language: str = "en"
    ) -> Optional[List[Dict[str, Any]]]:
        """
        Query YouTube Data API v3 if API key is configured.
        Returns a list of clean video dictionary records or None if unavailable.
        """
        api_key = settings.youtube_api_key
        if not api_key:
            return None

        try:
            # Prepare search parameters for educational video discovery
            search_query = f"{query} full tutorial lecture education"
            params = {
                "part": "snippet",
                "q": search_query,
                "type": "video",
                "videoEmbeddable": "true",
                "maxResults": min(max_results, 15),
                "relevanceLanguage": language if language in ["en", "hi", "te"] else "en",
                "safeSearch": "strict",
                "key": api_key,
            }
            url = f"https://www.googleapis.com/youtube/v3/search?{urllib.parse.urlencode(params)}"
            req = urllib.request.Request(
                url,
                headers={"User-Agent": "StudentRoadmapEducation/1.0"}
            )
            with urllib.request.urlopen(req, timeout=5) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                items = data.get("items", [])
                results = []
                for item in items:
                    v_id = item.get("id", {}).get("videoId")
                    snippet = item.get("snippet", {})
                    if v_id and snippet:
                        results.append({
                            "youtube_id": v_id,
                            "title": snippet.get("title", ""),
                            "channel": snippet.get("channelTitle", "YouTube Educator"),
                            "description": snippet.get("description", ""),
                            "thumbnail_url": snippet.get("thumbnails", {}).get("high", {}).get("url") or f"https://img.youtube.com/vi/{v_id}/hqdefault.jpg",
                            "language": language,
                            "duration": "25 mins",
                            "difficulty_level": "Intermediate",
                            "is_verified": True
                        })
                return results if results else None
        except Exception as e:
            logger.warning(f"YouTube Data API query failed (falling back to database): {e}")
            return None
