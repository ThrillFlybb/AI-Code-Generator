from abc import ABC, abstractmethod
from collections.abc import AsyncIterator
from dataclasses import dataclass


@dataclass(frozen=True)
class AiRequest:
    task: str
    prompt: str
    language: str | None = None


@dataclass(frozen=True)
class AiResponse:
    provider: str
    content: str


class AiProvider(ABC):
    name: str

    @abstractmethod
    async def generate(self, request: AiRequest) -> AiResponse:
        raise NotImplementedError

    async def explain(self, request: AiRequest) -> AiResponse:
        return await self.generate(request)

    async def debug(self, request: AiRequest) -> AiResponse:
        return await self.generate(request)

    async def optimize(self, request: AiRequest) -> AiResponse:
        return await self.generate(request)

    async def review(self, request: AiRequest) -> AiResponse:
        return await self.generate(request)

    async def document(self, request: AiRequest) -> AiResponse:
        return await self.generate(request)

    async def stream(self, request: AiRequest) -> AsyncIterator[str]:
        response = await self.generate(request)
        yield response.content
