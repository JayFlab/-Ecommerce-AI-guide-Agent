# E-commerce AI Guide

Web-first MVP for an e-commerce AI shopping guide system. The project follows `DEV_SPEC.md` and focuses on:

- FastAPI backend with modular monolith boundaries
- React + TypeScript frontend
- RAG knowledge base scaffolding
- Shopping-guide Agent scaffolding
- SSE streaming chat contract
- Product cards
- Multimodal input placeholders
- Evaluation and feedback loop scaffolding
- Docker Compose local infrastructure

## Layout

```text
backend/          FastAPI backend
frontend/         React TypeScript frontend
docs/             deployment, error codes, ADRs
scripts/          local helper scripts
docker-compose.yml
DEV_SPEC.md       source of truth for product and engineering requirements
```

## Local Development

1. Review `.env.example`. For local secrets, create your own `.env` and export the values before starting services.
2. Start dependencies and apps:

```powershell
docker compose up --build
```

3. Backend health:

```text
http://localhost:8000/api/health/ready
```

4. Frontend:

```text
http://localhost:5173
```

## Current Status

This is the phase A scaffold. It establishes contracts, folders, health checks, models, routers, and placeholder services. RAG, Agent, LLM provider integration, document parsing, and evaluation logic are intentionally stubbed for subsequent phases.
