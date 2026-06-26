import httpx
from fastapi import HTTPException, status

from app.ai.base import AiProvider, AiRequest, AiResponse
from app.core.config import settings


class OpenRouterProvider(AiProvider):
    name = "openrouter"

    async def generate(self, request: AiRequest) -> AiResponse:
        if not settings.openrouter_api_key:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="OPENROUTER_API_KEY is not configured.")

        async with httpx.AsyncClient(timeout=60) as client:
            response = await client.post(
                "https://openrouter.ai/api/v1/chat/completions",
                headers={"Authorization": f"Bearer {settings.openrouter_api_key}"},
                json={
                    "model": "openai/gpt-4o-mini",
                    "messages": [
                        {"role": "system", "content": "You are CodePilot AI, a senior coding assistant."},
                        {"role": "user", "content": f"Task: {request.task}\n{request.prompt}"},
                    ],
                },
            )
            response.raise_for_status()
            data = response.json()
        return AiResponse(provider=self.name, content=data["choices"][0]["message"]["content"])
