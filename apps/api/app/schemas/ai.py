from pydantic import BaseModel, Field


class AiTaskRequest(BaseModel):
    task: str = Field(min_length=1, max_length=40)
    prompt: str = Field(min_length=1, max_length=12000)
    language: str | None = Field(default=None, max_length=80)
    provider: str | None = Field(default=None, max_length=80)


class AiTaskResponse(BaseModel):
    provider: str
    content: str
    code: str | None = None
    explanation: str | None = None
    complexity: str | None = None
    notes: str | None = None
