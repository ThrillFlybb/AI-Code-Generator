from fastapi import APIRouter

from app.schemas.ai import AiTaskRequest, AiTaskResponse
from app.services.ai_service import AiService

router = APIRouter()


@router.post("/task", response_model=AiTaskResponse)
async def run_ai_task(payload: AiTaskRequest) -> AiTaskResponse:
    return await AiService().run_task(payload)
