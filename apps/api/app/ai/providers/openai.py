import httpx
from fastapi import HTTPException, status

from app.ai.base import AiProvider, AiRequest, AiResponse
from app.core.config import settings


class OpenAIProvider(AiProvider):
    name = "openai"

    async def generate(self, request: AiRequest) -> AiResponse:
        if not settings.openai_api_key:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="OPENAI_API_KEY is not configured.")

        async with httpx.AsyncClient(timeout=60) as client:
            response = await client.post(
                "https://api.openai.com/v1/chat/completions",
                headers={"Authorization": f"Bearer {settings.openai_api_key}"},
                json={
                    "model": "gpt-4.1-mini",
                    "messages": [
                        {"role": "system", "content": "You are CodePilot AI, a senior coding assistant."},
                        {"role": "user", "content": f"Task: {request.task}\n{request.prompt}"},
                    ],
                },
            )
            response.raise_for_status()
            data = response.json()
        return AiResponse(provider=self.name, content=data["choices"][0]["message"]["content"])
