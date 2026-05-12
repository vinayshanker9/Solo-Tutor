# Solo Tutor — AI-Powered Learning Platform

[![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Supabase](https://img.shields.io/badge/Supabase-pgvector-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docker.com)

> **Patent-pending AI learning platform with multimodal RAG pipeline for hallucination-free Q&A over documents and YouTube URLs.**
> *Filing in progress — Jain University, Faculty of Engineering and Technology, 2024.*

---

## 🚀 Key Features
* **Multimodal RAG Pipeline**: Combines text document chunks and YouTube video transcripts via custom `pgvector` similarity functions.
* **Automated Quiz Generation**: Creates multi-choice assessments directly from ingested context models using validated Pydantic JSON schemas.
* **Whisper Audio Fallback**: Employs OpenAI's Whisper model to transcribe video audio streams whenever automatic text captions are disabled or missing.
* **High-Throughput Chunk Ingestion**: Ingests and matches up to 1000+ embedded document chunks with sub-second vector search query latency.
* **Concurrent Ingestion**: Leverages FastAPI background tasks for async, race-condition-free document segment parsing and DB ingestion.

---

## 📐 System Architecture

```mermaid
graph TD
    A[User Client: React Dashboard] -->|1. Upload File / Youtube Link| B(FastAPI Gateway)
    B -->|2. Async Thread Spawn| C{Ingestion Workers}
    C -->|3a. Parse PDFs/Text| D[Semantic Ingestion]
    C -->|3b. Query Video IDs| E[YouTube Transcripts API]
    C -->|3c. Fallback Audio Stream| F[OpenAI Whisper API]
    D & E & F -->|4. Text Extraction| G[Sliding Window Chunking]
    G -->|5. Vectorize Chunks: 1536-dim| H[OpenAI Embeddings API]
    H -->|6. Bulk Store pgvector| I[(Supabase / PostgreSQL)]
    
    A -->|7. Q&A Prompt / Quiz Request| B
    B -->|8. Cosine Similarity RPC| I
    I -->|9. Fetch Grounded Context| B
    B -->|10. Synthesize Answer/Assessment| J[OpenAI GPT-4o Model]
    J -->|11. Validated JSON Response| A
```

---

## 🛠️ Tech Stack
* **Frontend**: React.js (Vite), Tailwind CSS, Lucide Icons, HSL Customized Glassmorphism CSS System.
* **Backend**: Python 3.11, FastAPI (Asynchronous routers), Uvicorn, Pydantic v2 (Data modeling & validation).
* **Database & Vector Store**: PostgreSQL, Supabase, `pgvector` (1536-dimension cosine similarity indexing).
* **AI Engine**: OpenAI (GPT-4o, Text-Embedding-3-Small, Whisper-1).
* **Infrastructure**: Docker & Docker Compose, GitHub Actions CI.

---

## 💻 How to Run Locally

### Prerequisites
* Python 3.11+
* Node.js 18+
* Docker & Docker Compose

### 1. Database Setup
```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

### 2. Spin up with Docker
```bash
docker-compose up --build
```

---

## 📜 Patent Registration Info
> **Faculty of Engineering and Technology, Jain University, Bangalore (2024)**
> **Title**: *Multimodal Retrieval-Augmented Ingest and Adaptive Learning Assessment Systems*
> **Co-Inventor**: Vinay Shanker
> **Current Status**: Patent filing in progress, administrative review phase.


### Variable Mappings
PORT and DB parameters are configured via environment bindings.
