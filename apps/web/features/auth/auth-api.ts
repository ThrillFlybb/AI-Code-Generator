import { apiFetch, authedApiFetch } from "@/features/api/client";

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = LoginPayload & {
  name: string;
};

export type TokenResponse = {
  access_token: string;
  token_type: "bearer";
};

export type RegisterResponse = {
  message: string;
  dev_verification_url: string | null;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    is_email_verified: boolean;
  };
};

export type MessageResponse = {
  message: string;
};

export type MeResponse = RegisterResponse["user"];

export function login(payload: LoginPayload) {
  return apiFetch<TokenResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function register(payload: RegisterPayload) {
  return apiFetch<RegisterResponse>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function verifyEmail(token: string) {
  return apiFetch<MessageResponse>("/api/auth/verify-email", {
    method: "POST",
    body: JSON.stringify({ token })
  });
}

export function getMe() {
  return authedApiFetch<MeResponse>("/api/auth/me");
}
