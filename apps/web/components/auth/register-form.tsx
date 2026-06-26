"use client";

import { useState } from "react";
import { Button } from "@/components/common/button";
import { register } from "@/features/auth/auth-api";

export function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);
    setIsSubmitting(true);

    try {
      const response = await register({ name, email, password });
      setStatus(response.message);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to create account.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
      <input
        className="h-11 w-full rounded-md border border-border bg-background px-3 outline-none focus:border-primary"
        placeholder="Name"
        autoComplete="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />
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
        autoComplete="new-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        minLength={8}
        required
      />
      {status ? <p className="rounded-md bg-muted p-3 text-sm text-muted-foreground">{status}</p> : null}
      <Button className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Creating..." : "Create account"}
      </Button>
    </form>
  );
}
