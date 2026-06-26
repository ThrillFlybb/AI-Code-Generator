import { apiFetch } from "@/features/api/client";

export type AiTaskPayload = {
  task: string;
  prompt: string;
  language?: string;
  provider?: string;
};

export type AiTaskResponse = {
  provider: string;
  content: string;
  code: string | null;
  explanation: string | null;
  complexity: string | null;
  notes: string | null;
};

export function runAiTask(payload: AiTaskPayload) {
  return apiFetch<AiTaskResponse>("/api/ai/task", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}
