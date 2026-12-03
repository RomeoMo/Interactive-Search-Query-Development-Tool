import os

from dotenv import load_dotenv
from elasticsearch import Elasticsearch
from fastapi import APIRouter
from pydantic import BaseModel

load_dotenv()

router = APIRouter()

es = Elasticsearch(
    os.getenv(
        "ELASTICSEARCH_URL",
        "http://localhost:9200",
    )
)

INDEX_NAME = os.getenv(
    "ELASTICSEARCH_INDEX",
    "openalex-works",
)


class SearchRequest(BaseModel):
    query: str


@router.post("/search")
def search(request: SearchRequest):

    response = es.search(
        index=INDEX_NAME,
        query={
            "query_string": {
                "query": request.query,
                "fields": ["title", "abstract"],
            }
        },
        source=["id", "title", "abstract"],
        track_total_hits=True,
        size=20,
    )

    return {
        "total": response["hits"]["total"]["value"],
        "documents": [
            hit["_source"]
            for hit in response["hits"]["hits"]
        ],
    }