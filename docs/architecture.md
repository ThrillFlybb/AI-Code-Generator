# Architecture

CodePilot AI uses a feature-oriented monorepo. The frontend owns user experience and client state, while the backend owns authentication, persistence, rate limiting, exports, and AI orchestration.

## AI Flow

```txt
HTTP route
  -> application service
    -> task-specific prompt builder
      -> provider interface
        -> provider adapter
```

The application never calls a vendor SDK directly from route handlers. New providers should implement the shared provider contract and be selected through configuration.

## First Vertical Slice

The first product slice is:

1. User authenticates.
2. User opens the workspace.
3. User sends a prompt.
4. Backend streams an Ollama response.
5. Conversation and generated code are persisted.
6. User can copy or export the result.
