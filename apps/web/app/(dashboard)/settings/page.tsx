export default function SettingsPage() {
  return (
    <section>
      <h1 className="text-3xl font-semibold">Settings</h1>
      <p className="mt-2 text-muted-foreground">Manage AI providers, editor preferences, and export defaults.</p>
      <div className="mt-6 rounded-lg border border-border bg-surface p-6">
        <label className="text-sm font-medium" htmlFor="provider">Default provider</label>
        <select id="provider" className="mt-2 h-11 w-full max-w-sm rounded-md border border-border bg-background px-3">
          <option>Ollama</option>
          <option>OpenAI</option>
          <option>Gemini</option>
          <option>Claude</option>
          <option>OpenRouter</option>
        </select>
      </div>
    </section>
  );
}
