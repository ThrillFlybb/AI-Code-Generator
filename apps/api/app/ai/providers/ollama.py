import httpx

from app.ai.base import AiProvider, AiRequest, AiResponse
from app.core.config import settings


class OllamaProvider(AiProvider):
    name = "ollama"

    async def generate(self, request: AiRequest) -> AiResponse:
        prompt = self._build_prompt(request)
        async with httpx.AsyncClient(timeout=settings.ollama_timeout_seconds) as client:
            response = await client.post(
                f"{settings.ollama_base_url}/api/generate",
                json={"model": settings.ollama_model, "prompt": prompt, "stream": False},
            )
            response.raise_for_status()
            data = response.json()
        return AiResponse(provider=self.name, content=str(data.get("response", "")))

    def _build_prompt(self, request: AiRequest) -> str:
        language = f"\nLanguage: {request.language}" if request.language else ""
        return (
            "You are CodePilot AI, a senior coding assistant. "
            "Return practical, production-quality output.\n"
            f"Task: {request.task}{language}\n"
            f"User request:\n{request.prompt}"
        )
