# Deployment

## Local Docker Compose

1. Create environment file:

```powershell
Copy-Item .env.example .env
```

2. Start services:

```powershell
docker compose up --build
```

3. Verify:

```text
Backend:  http://localhost:8000/api/health/ready
Frontend: http://localhost:5173
Qdrant:   http://localhost:6333
```

## Services

| Service | Port | Purpose |
|---|---:|---|
| backend | 8000 | FastAPI API, SSE, RAG/Agent orchestration |
| frontend | 5173 | Vite dev server |
| postgres | 5432 | relational data |
| redis | 6379 | cache and future task queue |
| qdrant | 6333 | vector database |

## Production Notes

- Put model API keys only in backend environment variables.
- Use a production frontend image with Nginx.
- Run Alembic migrations before switching traffic.
- Persist PostgreSQL, Qdrant, and upload volumes.
- Configure real CORS origins before exposing the service.

