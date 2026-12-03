# Interactive Search Query Development Tool

A research prototype for interactive Boolean query development, analysis, and refinement in systematic literature reviews.

## Overview

This project aims to support researchers in developing and refining search queries for systematic literature reviews by combining traditional information retrieval, semantic analysis, and interactive visualization.

The current prototype uses OpenAlex as its academic data source and Elasticsearch as its local search engine.

## Features

- Interactive Boolean query builder
- Manual Boolean query editor
- Multiple keyword selection
- Boolean query parsing and AST visualization
- OpenAlex data ingestion and preprocessing
- Local academic document indexing
- Boolean document retrieval

## Research Directions

- Keyword and subquery contribution analysis
- Statistical keyword analysis
- Embedding-based keyword recommendation
- Scientific document representation
- Semantic and hybrid retrieval
- Interactive document visualization
- Model and retrieval evaluation

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | Next.js, TypeScript |
| UI | Tailwind CSS, shadcn/ui |
| Backend | Python, FastAPI |
| Search Engine | Elasticsearch |
| Data Source | OpenAlex |
| Infrastructure | Docker Compose |
| Dependency Management | npm, uv |

## Project Structure

```
.
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # FastAPI backend
│       ├── app/      # API endpoints
│       ├── ingestion/# Data ingestion
│       ├── scripts/  # Utility scripts
│       └── tests/    # Tests
├── data/             # Local datasets
├── compose.yaml
└── README.md
```

## Prerequisites

- Node.js and npm
- Python (see `apps/api/.python-version`)
- uv
- Docker and Docker Compose
- OpenAlex API key

## Getting Started

### 1. Start Elasticsearch

From the project root:

```bash
docker compose up -d
```

### 2. Configure the backend

```bash
cd apps/api
uv sync
cp .env.example .env
```

Configure the OpenAlex API key in `.env`.

```env
OPENALEX_API_KEY=your_api_key
ELASTICSEARCH_URL=http://localhost:9200
ELASTICSEARCH_INDEX=openalex-works
```

### 3. Import academic documents

From `apps/api`:

```bash
uv run python -m scripts.sync_openalex
```

The ingestion pipeline retrieves academic documents from OpenAlex, reconstructs abstracts, normalizes metadata, and indexes documents in Elasticsearch.

### 4. Start the backend

From `apps/api`:

```bash
uv run uvicorn app.main:app --reload --port 8000
```

API documentation: http://localhost:8000/docs

### 5. Start the frontend

From `apps/web`:

```bash
npm ci
npm run dev
```

Application: http://localhost:3000

## Architecture

```
OpenAlex API
      |
Data Ingestion Pipeline
      |
Elasticsearch
      |
FastAPI
      |
Next.js
```

Data ingestion and document retrieval are implemented as separate workflows.

## Roadmap

- [x] Interactive query builder and editor
- [x] Boolean query parser
- [x] AST visualization
- [x] Local Elasticsearch infrastructure
- [x] Initial OpenAlex integration
- [ ] End-to-end retrieval validation
- [ ] Corpus expansion and versioning
- [ ] AST-to-Query-DSL compiler
- [ ] Keyword contribution analysis
- [ ] Statistical keyword analysis
- [ ] Pre-trained embedding baselines
- [ ] SPECTER2-based semantic retrieval
- [ ] Domain-specific model fine-tuning
- [ ] Retrieval and model evaluation
- [ ] Interactive semantic visualization

## Data Management

Raw OpenAlex responses and processed datasets are stored locally and are not included in the Git repository.

API keys, model weights, and generated experiment artifacts are excluded from version control.

## References

- [OpenAlex](https://openalex.org/)
- [Elasticsearch](https://www.elastic.co/elasticsearch)
- [Introduction to Information Retrieval](https://nlp.stanford.edu/IR-book/)
- [SPECTER2](https://github.com/allenai/SPECTER2)
- [Search Refiner](https://github.com/ielab/searchrefiner)

## Project Status

Early-stage research prototype under active development.