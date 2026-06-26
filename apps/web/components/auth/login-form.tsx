"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Github } from "lucide-react";
import { Button } from "@/components/common/button";
import { getApiUrl } from "@/features/api/client";
import { login } from "@/features/auth/auth-api";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);
    setIsSubmitting(true);

    try {
      const response = await login({ email, password });
      localStorage.setItem("codepilot_access_token", response.access_token);
      router.push("/dashboard");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to sign in.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <input
          className="h-11 w-full rounded-md border border-border bg-background px-3 outline-none focus:border-primary"
          placeholder="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <input
          className="h-11 w-full rounded-md border border-border bg-background px-3 outline-none focus:border-primary"
          placeholder="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={8}
          required
        />
        {status ? <p className="rounded-md bg-muted p-3 text-sm text-muted-foreground">{status}</p> : null}
        <Button className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Button
          variant="secondary"
          className="gap-2"
          type="button"
          onClick={() => {
            window.location.href = getApiUrl("/api/auth/oauth/github");
          }}
        >
          <Github size={16} /> GitHub
        </Button>
        <Button
          variant="secondary"
          type="button"
          onClick={() => {
            window.location.href = getApiUrl("/api/auth/oauth/google");
          }}
        >
          Google
        </Button>
      </div>
    </>
  );
}
