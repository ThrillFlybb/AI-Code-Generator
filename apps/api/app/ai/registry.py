from fastapi import HTTPException, status

from app.ai.base import AiProvider
from app.ai.providers.claude import ClaudeProvider
from app.ai.providers.gemini import GeminiProvider
from app.ai.providers.ollama import OllamaProvider
from app.ai.providers.openai import OpenAIProvider
from app.ai.providers.openrouter import OpenRouterProvider
from app.core.config import settings


def get_provider(name: str | None = None) -> AiProvider:
    provider_name = (name or settings.default_ai_provider).lower()
    providers: dict[str, AiProvider] = {
        "ollama": OllamaProvider(),
        "openai": OpenAIProvider(),
        "gemini": GeminiProvider(),
        "claude": ClaudeProvider(),
        "openrouter": OpenRouterProvider(),
    }

    provider = providers.get(provider_name)
    if provider is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Unsupported AI provider.")
    return provider
