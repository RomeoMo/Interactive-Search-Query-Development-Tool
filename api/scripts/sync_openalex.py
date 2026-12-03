import json
from pathlib import Path

from ingestion.openalex import fetch_works
from ingestion.transformer import transform_work
from ingestion.indexer import index_documents


PROJECT_ROOT = Path(__file__).resolve().parents[3]

DATA_DIR = PROJECT_ROOT / "data" / "openalex"

RAW_DIR = DATA_DIR / "raw"
PROCESSED_PATH = DATA_DIR / "processed" / "works.json"


SEARCH_GROUPS = [
    {
        "name": "climate",
        "query": '"climate change"',
        "limit": 40,
    },
    {
        "name": "health",
        "query": '"public health"',
        "limit": 40,
    },
    {
        "name": "climate_health",
        "query": '"climate change" AND "public health"',
        "limit": 20,
    },
]


def save_json(path: Path, data):
    path.parent.mkdir(
        parents=True,
        exist_ok=True,
    )

    path.write_text(
        json.dumps(
            data,
            ensure_ascii=False,
            indent=2,
        ),
        encoding="utf-8",
    )


def main():

    all_works = {}

    for group in SEARCH_GROUPS:

        response = fetch_works(
            query=group["query"],
            limit=group["limit"],
        )

        works = response["results"]

        print(
            f"{group['name']}: "
            f"{len(works)} works fetched"
        )

        # Save raw response separately
        save_json(
            RAW_DIR / f"{group['name']}.json",
            response,
        )

        # Deduplicate by OpenAlex ID
        for work in works:
            all_works[work["id"]] = work

    print(f"Unique works: {len(all_works)}")

    # Transform documents
    documents = [
        transform_work(work)
        for work in all_works.values()
    ]

    # Save processed documents
    save_json(PROCESSED_PATH, documents)

    # Index documents
    count = index_documents(documents)

    print(f"Indexed: {count} documents")


if __name__ == "__main__":
    main()