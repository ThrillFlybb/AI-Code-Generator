import { Suspense } from "react";
import { VerifyEmailClient } from "@/components/auth/verify-email-client";

export default function VerifyEmailPage() {
  return (
    <main className="grid min-h-screen place-items-center px-5">
      <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
        <VerifyEmailClient />
      </Suspense>
    </main>
  );
}
