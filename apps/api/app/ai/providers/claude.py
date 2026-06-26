import httpx
from fastapi import HTTPException, status

from app.ai.base import AiProvider, AiRequest, AiResponse
from app.core.config import settings


class ClaudeProvider(AiProvider):
    name = "claude"

    async def generate(self, request: AiRequest) -> AiResponse:
        if not settings.anthropic_api_key:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="ANTHROPIC_API_KEY is not configured.")

        async with httpx.AsyncClient(timeout=60) as client:
            response = await client.post(
                "https://api.anthropic.com/v1/messages",
                headers={
                    "x-api-key": settings.anthropic_api_key,
                    "anthropic-version": "2023-06-01",
                },
                json={
                    "model": "claude-3-5-haiku-latest",
                    "max_tokens": 2048,
                    "messages": [{"role": "user", "content": f"Task: {request.task}\n{request.prompt}"}],
                },
            )
            response.raise_for_status()
            data = response.json()
        return AiResponse(provider=self.name, content=data["content"][0]["text"])
