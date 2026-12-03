import os

import httpx
from dotenv import load_dotenv

load_dotenv()

API_URL = "https://api.openalex.org/works"


def fetch_works(query: str, limit: int = 100) -> dict:
    api_key = os.getenv("OPENALEX_API_KEY")

    if not api_key:
        raise RuntimeError("OPENALEX_API_KEY is missing")

    params = {
        "api_key": api_key,
        "search": query,
        "per_page": limit,
        "filter": "has_abstract:true",
    }

    response = httpx.get(
        API_URL,
        params=params,
        timeout=30,
    )

    response.raise_for_status()

    return response.json()