import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center px-5">
      <section className="w-full max-w-md rounded-lg border border-border bg-surface p-6 shadow-soft">
        <h1 className="text-2xl font-semibold">Welcome back</h1>
        <p className="mt-2 text-sm text-muted-foreground">Sign in to continue your coding workspace.</p>
        <LoginForm />
        <p className="mt-5 text-center text-sm text-muted-foreground">
          New here? <Link href="/register" className="text-foreground underline">Create account</Link>
        </p>
      </section>
    </main>
  );
}
