import Link from "next/link";
import { RegisterForm } from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <main className="grid min-h-screen place-items-center px-5">
      <section className="w-full max-w-md rounded-lg border border-border bg-surface p-6 shadow-soft">
        <h1 className="text-2xl font-semibold">Create your account</h1>
        <p className="mt-2 text-sm text-muted-foreground">Save projects, conversations, and exports.</p>
        <RegisterForm />
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Already have an account? <Link href="/login" className="text-foreground underline">Sign in</Link>
        </p>
      </section>
    </main>
  );
}
