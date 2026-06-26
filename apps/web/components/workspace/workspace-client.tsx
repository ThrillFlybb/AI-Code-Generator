"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { Bot, Copy, Download, FileText, Terminal, Wand2 } from "lucide-react";
import { Button } from "@/components/common/button";
import { runAiTask } from "@/features/ai/ai-api";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-sm text-muted-foreground">Loading editor...</div>
});

const actions = ["Generate", "Explain", "Debug", "Optimize", "Review", "Tests", "Docs", "Convert"] as const;

type Action = (typeof actions)[number];
type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

const initialMessages: ChatMessage[] = [
  { role: "user", content: "Create a FastAPI JWT authentication service with PostgreSQL." },
  { role: "assistant", content: "I will structure this with services, schemas, password hashing, token helpers, and protected route dependencies." }
];

const starterCode = `function greet(name) {
  return \`Hello, \${name}.\`;
}

console.log(greet("CodePilot"));
console.log("Edit this file, then click Run code.");
`;

export function WorkspaceClient() {
  const conversationScrollRef = useRef<HTMLDivElement | null>(null);
  const [selectedAction, setSelectedAction] = useState<Action>("Generate");
  const [prompt, setPrompt] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(starterCode);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [runOutput, setRunOutput] = useState("Run output will appear here.");
  const [explanation, setExplanation] = useState("AI explanations will appear here after a task runs.");
  const [complexity, setComplexity] = useState("Complexity analysis will appear here when available.");
  const [notes, setNotes] = useState("Notes and caveats will appear here.");
  const [isRunning, setIsRunning] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);

  const filename = useMemo(() => {
    const extensions: Record<string, string> = {
      python: "main.py",
      typescript: "index.ts",
      javascript: "index.js",
      java: "Main.java",
      cpp: "main.cpp"
    };
    return extensions[language] ?? "code.txt";
  }, [language]);

  useEffect(() => {
    const scrollElement = conversationScrollRef.current;
    if (scrollElement) {
      scrollElement.scrollTo({ top: scrollElement.scrollHeight, behavior: "smooth" });
    }
  }, [messages, explanation, complexity, notes]);

  async function handleAiSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt || isRunning) {
      return;
    }

    const userMessage: ChatMessage = { role: "user", content: trimmedPrompt };
    setMessages((current) => [...current, userMessage]);
    setPrompt("");
    setIsRunning(true);

    try {
      const response = await runAiTask({
        task: selectedAction.toLowerCase(),
        prompt: `${trimmedPrompt}\n\nCurrent code:\n${code}`,
        language
      });
      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: response.explanation || response.content || "The provider returned an empty response."
      };
      setMessages((current) => [...current, assistantMessage]);
      setExplanation(response.explanation || "No explanation returned.");
      setComplexity(response.complexity || "Complexity was not provided.");
      setNotes(response.notes || `Provider: ${response.provider}`);
      if (response.code && ["Generate", "Debug", "Optimize", "Convert", "Tests"].includes(selectedAction)) {
        setCode(response.code);
      }
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "system",
          content:
            error instanceof Error
              ? error.message
              : "The AI request failed. Check whether the backend and selected AI provider are running."
        }
      ]);
    } finally {
      setIsRunning(false);
    }
  }

  function runCode() {
    setIsExecuting(true);
    const logs: string[] = [];
    const scopedConsole = {
      log: (...args: unknown[]) => logs.push(args.map(formatOutputValue).join(" ")),
      error: (...args: unknown[]) => logs.push(`Error: ${args.map(formatOutputValue).join(" ")}`),
      warn: (...args: unknown[]) => logs.push(`Warning: ${args.map(formatOutputValue).join(" ")}`)
    };

    try {
      if (language !== "javascript") {
        setRunOutput("The in-browser runner currently supports JavaScript. Use AI actions for other languages until backend sandboxes are added.");
        return;
      }

      const execute = new Function("console", code);
      execute(scopedConsole);
      setRunOutput(logs.length ? logs.join("\n") : "Code ran successfully with no console output.");
    } catch (error) {
      setRunOutput(error instanceof Error ? error.message : "Code execution failed.");
    } finally {
      setIsExecuting(false);
    }
  }

  function formatOutputValue(value: unknown) {
    if (typeof value === "string") {
      return value;
    }
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }

  async function copyCode() {
    await navigator.clipboard.writeText(code);
  }

  function downloadCode() {
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid min-h-[calc(100vh-6.5rem)] gap-4 xl:grid-cols-[280px_minmax(0,1fr)_360px]">
      <aside className="rounded-lg border border-border bg-surface p-4">
        <div className="flex items-center gap-2">
          <Wand2 size={18} className="text-primary" />
          <h2 className="font-semibold">Actions</h2>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 xl:grid-cols-1">
          {actions.map((action) => (
            <button
              key={action}
              className={`rounded-md border border-border px-3 py-2 text-left text-sm transition hover:bg-muted ${
                selectedAction === action ? "bg-muted text-foreground" : "text-muted-foreground"
              }`}
              onClick={() => setSelectedAction(action)}
              type="button"
            >
              {action}
            </button>
          ))}
        </div>
        <div className="mt-6 rounded-md bg-muted p-3">
          <p className="text-sm font-medium">Current project</p>
          <p className="mt-1 text-sm text-muted-foreground">AI mode: {selectedAction}</p>
        </div>
        <label className="mt-5 block text-sm font-medium" htmlFor="language">
          Language
        </label>
        <select
          id="language"
          className="mt-2 h-10 w-full rounded-md border border-border bg-background px-3 text-sm"
          value={language}
          onChange={(event) => setLanguage(event.target.value)}
        >
          <option value="typescript">TypeScript</option>
          <option value="python">Python</option>
          <option value="javascript">JavaScript</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
        </select>
      </aside>

      <section className="overflow-hidden rounded-lg border border-border bg-surface">
        <div className="flex h-12 items-center justify-between border-b border-border px-4">
          <div>
            <h1 className="text-sm font-semibold">Editor</h1>
            <p className="text-xs text-muted-foreground">{filename}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" className="gap-2" aria-label="Run code" onClick={runCode} disabled={isExecuting}>
              <Terminal size={16} /> {isExecuting ? "Running" : "Run code"}
            </Button>
            <Button variant="secondary" className="size-9 px-0" aria-label="Copy code" onClick={copyCode}>
              <Copy size={16} />
            </Button>
            <Button variant="secondary" className="size-9 px-0" aria-label="Download code" onClick={downloadCode}>
              <Download size={16} />
            </Button>
          </div>
        </div>
        <div className="h-[520px]">
          <MonacoEditor
            height="100%"
            language={language}
            value={code}
            onChange={(value) => setCode(value ?? "")}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              padding: { top: 18 },
              scrollBeyondLastLine: false
            }}
          />
        </div>
        <div className="border-t border-border bg-background p-4">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Terminal size={16} className="text-primary" />
            Output
          </div>
          <pre className="mt-3 max-h-40 overflow-auto rounded-md bg-muted p-3 text-sm leading-6 text-muted-foreground">{runOutput}</pre>
        </div>
      </section>

      <aside className="flex h-[calc(100vh-6.5rem)] min-h-[620px] flex-col rounded-lg border border-border bg-surface">
        <div className="border-b border-border p-4">
          <h2 className="font-semibold">Conversation</h2>
          <p className="mt-1 text-sm text-muted-foreground">{isRunning ? "Running AI task..." : "Responses and errors appear here."}</p>
        </div>
        <div ref={conversationScrollRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4">
          <section className="rounded-md border border-border p-3">
            <h3 className="text-sm font-semibold">Explanation</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{explanation}</p>
          </section>
          <section className="rounded-md border border-border p-3">
            <h3 className="text-sm font-semibold">Complexity</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{complexity}</p>
          </section>
          <section className="rounded-md border border-border p-3">
            <h3 className="text-sm font-semibold">Notes</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{notes}</p>
          </section>
          {messages.map((message) => (
            <article key={message.content} className="rounded-md bg-muted p-3">
              <p className="text-xs font-medium uppercase text-muted-foreground">{message.role}</p>
              <p className="mt-2 text-sm leading-6">{message.content}</p>
            </article>
          ))}
        </div>
        <form className="border-t border-border p-4" onSubmit={handleAiSubmit}>
          <textarea
            className="min-h-28 w-full resize-none rounded-md border border-border bg-background p-3 text-sm outline-none focus:border-primary"
            placeholder="Ask CodePilot to generate, explain, debug, optimize, or review code..."
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
          />
          <div className="mt-3 flex items-center justify-between">
            <Button variant="secondary" className="gap-2" type="button">
              <FileText size={16} /> Attach
            </Button>
            <Button className="gap-2" disabled={isRunning || !prompt.trim()}>
              <Bot size={16} /> {isRunning ? "Asking AI" : `${selectedAction} with AI`}
            </Button>
          </div>
        </form>
      </aside>
    </div>
  );
}
