# ADR 0002: Qdrant as Initial Vector Store

## Status

Accepted for MVP scaffold

## Context

The system needs vector retrieval for product documents and marketing materials. The MVP favors clear operational separation and easy local Docker Compose setup.

## Decision

Use Qdrant as the initial vector database. Keep vector operations behind `app/rag` abstractions so pgvector can be adopted later if a single PostgreSQL deployment is preferred.

## Consequences

- Qdrant can be started as an isolated service in Docker Compose.
- Retrieval code remains replaceable.
- PostgreSQL remains responsible for business records and metadata.

