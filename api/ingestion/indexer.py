import os

from dotenv import load_dotenv
from elasticsearch import Elasticsearch
from elasticsearch.helpers import bulk

load_dotenv()

ES_URL = os.getenv(
    "ELASTICSEARCH_URL",
    "http://localhost:9200",
)

INDEX_NAME = os.getenv(
    "ELASTICSEARCH_INDEX",
    "openalex-works",
)


MAPPING = {
    "dynamic": "strict",
    "properties": {
        "id": {"type": "keyword"},
        "doi": {"type": "keyword"},

        "title": {
            "type": "text",
            "analyzer": "standard",
        },
        "abstract": {
            "type": "text",
            "analyzer": "standard",
        },

        "publication_year": {"type": "integer"},
        "publication_date": {"type": "date"},
        "language": {"type": "keyword"},
        "type": {"type": "keyword"},

        "keywords": {
            "type": "nested",
            "dynamic": False,
            "properties": {
                "id": {"type": "keyword"},
                "display_name": {
                    "type": "keyword",
                },
                "score": {"type": "float"},
            },
        },

        "topics": {
            "type": "nested",
            "dynamic": False,
            "properties": {
                "id": {"type": "keyword"},
                "display_name": {
                    "type": "keyword",
                },
                "score": {"type": "float"},
            },
        },

        "primary_topic": {
            "type": "object",
            "dynamic": False,
            "properties": {
                "id": {"type": "keyword"},
                "display_name": {
                    "type": "keyword",
                },
            },
        },

        "mesh": {
            "type": "object",
            "enabled": False,
        },

        "cited_by_count": {"type": "integer"},

        "authors": {
            "type": "nested",
            "properties": {
                "id": {"type": "keyword"},
                "name": {"type": "keyword"},
            },
        },

        "source": {"type": "keyword"},
        "is_open_access": {"type": "boolean"},
        "is_retracted": {"type": "boolean"},

        "created_date": {"type": "date"},
        "updated_date": {"type": "date"},
    },
}


def create_index(es: Elasticsearch):

    if es.indices.exists(index=INDEX_NAME):
        return

    es.indices.create(
        index=INDEX_NAME,
        settings={
            "number_of_shards": 1,
            "number_of_replicas": 0,
        },
        mappings=MAPPING,
    )


def index_documents(documents: list[dict]) -> int:

    with Elasticsearch(ES_URL) as es:

        if not es.ping():
            raise RuntimeError(
                "Elasticsearch is unavailable"
            )

        create_index(es)

        actions = [
            {
                "_op_type": "index",
                "_index": INDEX_NAME,
                "_id": document["id"],
                "_source": document,
            }
            for document in documents
        ]

        success, _ = bulk(
            es,
            actions,
            refresh=True,
        )

        return success