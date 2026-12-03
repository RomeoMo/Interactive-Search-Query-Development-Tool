def reconstruct_abstract(
    inverted_index: dict | None,
) -> str | None:

    if not inverted_index:
        return None

    positions = [
        (position, word)
        for word, indices in inverted_index.items()
        for position in indices
    ]

    positions.sort(key=lambda item: item[0])

    return " ".join(
        word for _, word in positions
    )


def transform_work(work: dict) -> dict:

    primary_location = work.get("primary_location") or {}
    source = primary_location.get("source") or {}
    open_access = work.get("open_access") or {}

    return {
        # Identity
        "id": work["id"].rsplit("/", 1)[-1],
        "doi": work.get("doi"),

        # Searchable content
        "title": work.get("title"),
        "abstract": reconstruct_abstract(
            work.get("abstract_inverted_index")
        ),

        # Metadata
        "publication_year": work.get("publication_year"),
        "publication_date": work.get("publication_date"),
        "language": work.get("language"),
        "type": work.get("type"),

        # Semantic information
        "keywords": work.get("keywords") or [],
        "topics": work.get("topics") or [],
        "primary_topic": work.get("primary_topic"),
        "mesh": work.get("mesh") or [],

        # Bibliometrics
        "cited_by_count": work.get("cited_by_count"),

        # Publication
        "authors": [
            {
                "id": author.get("author", {}).get("id"),
                "name": author.get("author", {}).get(
                    "display_name"
                ),
            }
            for author in work.get("authorships") or []
        ],
        "source": source.get("display_name"),
        "is_open_access": open_access.get("is_oa"),

        # Quality
        "is_retracted": work.get("is_retracted"),

        # Data management
        "created_date": work.get("created_date"),
        "updated_date": work.get("updated_date"),
    }