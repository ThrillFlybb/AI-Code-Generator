import httpx
from fastapi import HTTPException, status

from app.ai.base import AiProvider, AiRequest, AiResponse
from app.core.config import settings


class GeminiProvider(AiProvider):
    name = "gemini"

    async def generate(self, request: AiRequest) -> AiResponse:
        if not settings.gemini_api_key:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="GEMINI_API_KEY is not configured.")

        url = (
            "https://generativelanguage.googleapis.com/v1beta/models/"
            f"gemini-1.5-flash:generateContent?key={settings.gemini_api_key}"
        )
        async with httpx.AsyncClient(timeout=60) as client:
            response = await client.post(
                url,
                json={"contents": [{"parts": [{"text": f"Task: {request.task}\n{request.prompt}"}]}]},
            )
            response.raise_for_status()
            data = response.json()
        text = data["candidates"][0]["content"]["parts"][0]["text"]
        return AiResponse(provider=self.name, content=text)
