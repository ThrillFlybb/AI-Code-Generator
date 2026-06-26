# CodePilot AI

CodePilot AI is a production-oriented AI coding assistant for generating, explaining, debugging, optimizing, reviewing, documenting, testing, converting, and exporting code.

## Stack

- Frontend: Next.js 15, React 19, TypeScript, Tailwind CSS
- Backend: FastAPI, Python 3.12, SQLAlchemy, Alembic
- Database: PostgreSQL
- AI providers: Ollama by default, with adapters for OpenAI, Gemini, Claude, and OpenRouter
- Runtime: Docker Compose for local development

## Quick Start

```bash
cp .env.example .env
pnpm install
pnpm dev:api
pnpm dev:web
```

Frontend runs at `http://localhost:3000`.
Backend runs at `http://localhost:8000`.

## Email Verification and SMTP

Email verification is enabled by default. In production, configure SMTP in `.env`:

```bash
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USERNAME=your-username
SMTP_PASSWORD=your-password
SMTP_FROM_EMAIL=noreply@yourdomain.com
SMTP_USE_TLS=true
```

For Gmail, use an app password rather than your normal Google password. Without SMTP, the backend prints the verification link to the API console for local development, but the frontend does not show a development verification shortcut.

## AI Provider Setup

Ollama is the default provider. Install Ollama, pull a model, and keep it running:

```bash
ollama pull codellama
ollama serve
```

Then use the workspace AI actions. The workspace returns structured code, explanation, complexity, and notes when the provider is available.

## Current Foundation

This repository is scaffolded as a monorepo with a polished frontend shell, FastAPI backend, database models, JWT authentication services, and an AI provider abstraction ready for implementation expansion.
