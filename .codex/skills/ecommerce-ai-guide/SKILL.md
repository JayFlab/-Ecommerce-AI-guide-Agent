---
name: ecommerce-ai-guide
description: Use this project-local skill when working on this repository's Web-based e-commerce AI shopping guide system, including DEV_SPEC updates, architecture design, FastAPI backend, Web frontend, RAG knowledge base, Agent orchestration, product cards, multimodal input, evaluation, Docker deployment, and project planning.
---

# E-commerce AI Guide Project Skill

## Purpose

Use this skill for work inside this project. The project is a 3-week MVP for a Web-based e-commerce AI shopping guide system that combines RAG, an LLM-powered guide Agent, product cards, multimodal input, and evaluation feedback.

## Required Context

Before making architecture, implementation, or documentation decisions, read the project spec:

```text
../../../DEV_SPEC.md
```

Treat `DEV_SPEC.md` as the source of truth for scope, priorities, delivery plan, and acceptance criteria.

## Scope Guardrails

- Frontend is Web first. Do not introduce iOS or Android native implementation unless the user explicitly asks.
- Target is an MVP with production-style architecture, not a full commercial e-commerce platform.
- Do not add payment, order, refund, logistics, or large-scale recommendation systems unless explicitly requested.
- Prefer a modular monolith before microservices.
- Keep model API keys and provider calls on the backend. Never expose LLM API keys to frontend code.
- Prefer SSE for streaming chat unless the requirement truly needs bidirectional WebSocket behavior.

## Preferred Technical Direction

- Frontend: React + TypeScript or Vue + TypeScript.
- Backend: Python FastAPI.
- Database: PostgreSQL.
- Vector database: Qdrant or pgvector.
- Cache: Redis.
- Async tasks: Celery for heavier tasks, FastAPI BackgroundTasks for simple MVP tasks.
- RAG/Agent: LangGraph, LangChain, or LlamaIndex depending on implementation needs.
- Deployment: Docker Compose.
- Tests: pytest for backend and the frontend framework's native test runner where applicable.

## Architecture Rules

Keep backend responsibilities separated by module:

```text
api/            HTTP and SSE endpoints
schemas/        request and response models
models/         database models
repositories/   database access
services/       business logic
rag/            document parsing, chunking, embedding, retrieval, rerank
agent/          intent, state, tools, orchestration, prompts
llm/            model, embedding, and vision clients
workers/        async document and evaluation jobs
core/           config, logging, errors, security
```

For frontend work, keep chat UI, upload UI, product cards, API clients, state stores, and types separated.

## AI/RAG Requirements

- RAG answers must be grounded in retrieved knowledge and product data.
- Product facts such as price, parameters, inventory, and promotions should not be invented.
- When evidence is insufficient, the system should say that information is missing.
- Return structured data for product cards instead of forcing the frontend to parse free-form text.
- Record prompt version, model name, retrieved chunk IDs, token usage, latency, and feedback when implementing model calls.

## Evaluation Requirements

When adding or changing Agent/RAG behavior, consider evaluation data and metrics:

- answer accuracy
- retrieval hit rate
- product relevance
- context consistency
- hallucination rate
- citation correctness
- latency
- token cost

Prefer changes that make the system easier to evaluate and debug.

## Delivery Style

For this project, prioritize:

1. End-to-end runnable MVP.
2. Clear module boundaries.
3. Stable API contracts.
4. Observable model and retrieval behavior.
5. Focused tests around risky backend logic.
6. Minimal but useful documentation.
