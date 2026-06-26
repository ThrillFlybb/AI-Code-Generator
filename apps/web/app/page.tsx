import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, GitBranch, Sparkles } from "lucide-react";
import { Button } from "@/components/common/button";

const features = ["Generate production code", "Debug and explain errors", "Review, document, and test", "Switch AI providers"];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      <header className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Code2 size={17} />
          </span>
          CodePilot AI
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/login" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground">
            Sign in
          </Link>
          <Link href="/dashboard">
            <Button>Open app</Button>
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted-foreground">
            <Sparkles size={15} />
            Full lifecycle coding assistant
          </div>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-normal md:text-7xl">
            CodePilot AI
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            A refined AI workspace for generating, understanding, debugging, reviewing, documenting, and exporting code across real software projects.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/workspace">
              <Button className="w-full gap-2 sm:w-auto">
                Start building <ArrowRight size={17} />
              </Button>
            </Link>
            <Link href="/projects">
              <Button variant="secondary" className="w-full gap-2 sm:w-auto">
                View projects <GitBranch size={17} />
              </Button>
            </Link>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-surface p-4 shadow-soft">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <span className="size-3 rounded-full bg-red-400" />
            <span className="size-3 rounded-full bg-yellow-400" />
            <span className="size-3 rounded-full bg-green-500" />
            <span className="ml-3 text-sm text-muted-foreground">workspace.tsx</span>
          </div>
          <pre className="overflow-hidden pt-5 text-sm leading-7 text-foreground">
            <code>{`const assistant = await codePilot.generate({
  task: "Build a FastAPI auth service",
  constraints: ["JWT", "PostgreSQL", "tests"],
});

assistant.review();
assistant.document();
assistant.export("markdown");`}</code>
          </pre>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-2 rounded-md bg-muted px-3 py-2 text-sm">
                <CheckCircle2 size={16} className="text-primary" />
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
