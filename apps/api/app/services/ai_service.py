import json
import re

import httpx
from fastapi import HTTPException, status

from app.ai.base import AiRequest
from app.ai.registry import get_provider
from app.schemas.ai import AiTaskRequest, AiTaskResponse


class AiService:
    async def run_task(self, payload: AiTaskRequest) -> AiTaskResponse:
        provider = get_provider(payload.provider)
        request = AiRequest(
            task=payload.task,
            prompt=self._build_structured_prompt(payload),
            language=payload.language,
        )

        try:
            response = await provider.generate(request)
        except httpx.ConnectError as exc:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail=f"{provider.name.title()} is not reachable. Start the provider or choose another configured provider.",
            ) from exc
        except httpx.TimeoutException as exc:
            raise HTTPException(
                status_code=status.HTTP_504_GATEWAY_TIMEOUT,
                detail=f"{provider.name.title()} took too long to respond. The model may still be loading; try again.",
            ) from exc
        except httpx.HTTPStatusError as exc:
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail=f"{provider.name.title()} returned an error: {exc.response.status_code}.",
            ) from exc
        structured = self._parse_structured_response(response.content, payload.task)
        return AiTaskResponse(provider=response.provider, content=response.content, **structured)

    def _build_structured_prompt(self, payload: AiTaskRequest) -> str:
        language = payload.language or "the requested language"
        return (
            f"Task: {payload.task}\n"
            f"Language: {language}\n\n"
            "User request:\n"
            f"{payload.prompt}\n\n"
            "Return only valid JSON with exactly these keys:\n"
            "{\n"
            '  "code": "generated or improved code, or an empty string when not applicable",\n'
            '  "explanation": "clear explanation for the user",\n'
            '  "complexity": "time and space complexity when applicable",\n'
            '  "notes": "important caveats, assumptions, or next steps"\n'
            "}\n"
            "Do not wrap the JSON in markdown fences."
        )

    def _parse_structured_response(self, content: str, task: str) -> dict[str, str | None]:
        parsed = self._load_json_object(content)
        if parsed:
            return {
                "code": self._clean_value(parsed.get("code")),
                "explanation": self._clean_value(parsed.get("explanation")),
                "complexity": self._clean_value(parsed.get("complexity")),
                "notes": self._clean_value(parsed.get("notes")),
            }

        code = self._extract_code_block(content)
        if not code and task in {"generate", "debug", "optimize", "convert", "tests"}:
            code = content.strip()

        return {
            "code": code or None,
            "explanation": content.strip() if content.strip() else "No explanation returned.",
            "complexity": "Complexity was not provided by the model.",
            "notes": "The provider did not return structured JSON, so CodePilot normalized the response.",
        }

    def _load_json_object(self, content: str) -> dict | None:
        try:
            parsed = json.loads(content)
            return parsed if isinstance(parsed, dict) else None
        except json.JSONDecodeError:
            pass

        match = re.search(r"\{.*\}", content, flags=re.DOTALL)
        if not match:
            return None
        try:
            parsed = json.loads(match.group(0))
        except json.JSONDecodeError:
            return None
        return parsed if isinstance(parsed, dict) else None

    def _extract_code_block(self, content: str) -> str | None:
        match = re.search(r"```(?:\w+)?\s*(.*?)```", content, flags=re.DOTALL)
        if not match:
            return None
        return match.group(1).strip()

    def _clean_value(self, value: object) -> str | None:
        if value is None:
            return None
        text = str(value).strip()
        return text or None
