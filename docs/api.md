# API

The FastAPI service exposes OpenAPI documentation at `/docs` when running locally.

## Core Endpoints

- `GET /health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/projects`
- `POST /api/projects`
- `POST /api/ai/task`

Protected endpoints use a bearer JWT access token.
