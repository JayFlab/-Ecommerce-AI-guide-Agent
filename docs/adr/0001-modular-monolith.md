# ADR 0001: Modular Monolith First

## Status

Accepted

## Context

The MVP must be delivered in 3 weeks while covering Web chat, RAG, Agent orchestration, product cards, multimodal input, evaluation, and Docker deployment.

## Decision

Use a modular monolith FastAPI backend for phase A through D. Keep strong module boundaries in code, but deploy a single backend service.

## Consequences

- Lower local development and deployment complexity.
- Easier end-to-end debugging for an early AI application.
- Future microservice extraction remains possible around RAG, model gateway, and evaluation if load or ownership requires it.

