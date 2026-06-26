"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/common/button";
import { verifyEmail } from "@/features/auth/auth-api";

export function VerifyEmailClient() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [message, setMessage] = useState("Verifying your email...");

  useEffect(() => {
    if (!token) {
      setMessage("Verification token is missing.");
      return;
    }

    verifyEmail(token)
      .then((response) => setMessage(response.message))
      .catch((error: unknown) => setMessage(error instanceof Error ? error.message : "Verification failed."));
  }, [token]);

  return (
    <section className="w-full max-w-md rounded-lg border border-border bg-surface p-6 text-center shadow-soft">
      <h1 className="text-2xl font-semibold">Email verification</h1>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{message}</p>
      <Link href="/login" className="mt-6 inline-flex">
        <Button>Go to login</Button>
      </Link>
    </section>
  );
}
