# Interactive Search Query Development Tool

A research prototype for interactive Boolean query development, analysis, and refinement in systematic literature reviews.

## Overview

This project aims to support researchers in developing and refining search queries for systematic literature reviews by combining traditional information retrieval, semantic analysis, and interactive visualization.

The current prototype uses OpenAlex as its academic data source and Elasticsearch as its local search engine.

## Features

- Interactive Boolean query builder
- Manual Boolean query editor
- Multiple keyword selection
- Boolean query parsing
- Abstract Syntax Tree (AST) visualization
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
query-select/
├── api/                 # Python / FastAPI backend
├── mock/                # Mock data
├── web/                 # Next.js frontend
├── .gitignore
├── compose.yaml         # Docker infrastructure
└── README.md
```

## Prerequisites

- Node.js and npm
- Python
- uv
- Docker and Docker Compose
- OpenAlex API key

## Getting Started

### 1. Clone the repository

```bash
git clone git@github.com:RomeoMo/Interactive-Search-Query-Development-Tool.git query-select

cd query-select
```

### 2. Start Elasticsearch

From the project root:

```bash
docker compose up -d
```

Verify that Elasticsearch is running:

```bash
curl http://localhost:9200
```

### 3. Configure the backend

```bash
cd api
uv sync
```

Create a `.env` file in the `api/` directory with the following configuration:

```env
OPENALEX_API_KEY=your_api_key
ELASTICSEARCH_URL=http://localhost:9200
ELASTICSEARCH_INDEX=openalex-works
```

### 4. Import academic documents

From the `api/` directory:

```bash
uv run python -m scripts.sync_openalex
```

The ingestion pipeline retrieves academic documents from OpenAlex, reconstructs abstracts, normalizes metadata, and indexes documents in Elasticsearch.

### 5. Start the backend

From the `api/` directory:

```bash
uv run uvicorn app.main:app --reload --port 8000
```

- Backend: http://localhost:8000
- API documentation: http://localhost:8000/docs

### 6. Start the frontend

Open a new terminal and navigate to the project root:

```bash
cd web
npm ci
```

Create a `.env.local` file in the `web/` directory:

```env
FASTAPI_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

Application: http://localhost:3000

## System Architecture

### Data Ingestion

```
OpenAlex API
     |
     v
Data Ingestion Pipeline
     |
     v
Elasticsearch
```

### Document Retrieval

```
Next.js Frontend
       |
       v
FastAPI Backend
       |
       v
Elasticsearch
       |
       v
Document Results
```

Data ingestion and document retrieval are implemented as separate workflows.

## Roadmap

### Phase 1 — Boolean Query Development

- [x] Interactive query builder
- [x] Manual query editor
- [x] Boolean query parser
- [x] AST visualization
- [x] Local Elasticsearch infrastructure
- [x] Initial OpenAlex integration
- [ ] End-to-end retrieval validation
- [ ] AST-to-Query-DSL compiler
- [ ] Keyword contribution analysis
- [ ] Subquery contribution analysis

### Phase 2 — Dataset Management

- [ ] OpenAlex cursor pagination
- [ ] API budget management
- [ ] Automated data ingestion
- [ ] Corpus expansion
- [ ] Dataset versioning
- [ ] Training and evaluation dataset construction

### Phase 3 — Statistical and Semantic Analysis

- [ ] TF-IDF and BM25 baselines
- [ ] Keyword co-occurrence analysis
- [ ] PMI and PPMI analysis
- [ ] Word2Vec and FastText experiments
- [ ] Pre-trained embedding baselines
- [ ] SPECTER2-based semantic retrieval
- [ ] Domain-specific model fine-tuning

### Phase 4 — Evaluation and Visualization

- [ ] Keyword recommendation evaluation
- [ ] Retrieval evaluation
- [ ] Comparative model experiments
- [ ] Error analysis
- [ ] Keyword contribution visualization
- [ ] Document embedding visualization
- [ ] Interactive query refinement

## Data Management

Large datasets, raw OpenAlex responses, model weights, and generated experiment artifacts are stored locally and excluded from Git version control.

API keys and environment-specific configuration files must not be committed to the repository.

Dependency lock files are maintained under version control to support reproducibility.

## Research Methodology

The project follows an experimental approach to evaluating and improving search query development methods:

1. Define the research task and evaluation criteria.
2. Establish traditional information retrieval baselines.
3. Evaluate pre-trained embedding models.
4. Construct domain-specific training datasets.
5. Perform model fine-tuning.
6. Compare model and retrieval performance.
7. Conduct error analysis and iterative refinement.

Experiments will use consistent evaluation datasets and controlled experimental conditions where possible.

## References

- [OpenAlex](https://openalex.org/)
- [Elasticsearch](https://www.elastic.co/elasticsearch)
- [FastAPI](https://fastapi.tiangolo.com/)
- [Next.js](https://nextjs.org/)
- [Introduction to Information Retrieval](https://nlp.stanford.edu/IR-book/)
- [Search Refiner](https://github.com/ielab/searchrefiner)
- [SPECTER2](https://github.com/allenai/SPECTER2)
- [SciRepEval: A Multi-Format Benchmark for Scientific Document Representations](https://arxiv.org/abs/2211.13308)

## Project Status

Early-stage research prototype under active development.