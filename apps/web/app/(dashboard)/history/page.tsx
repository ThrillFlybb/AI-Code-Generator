export default function HistoryPage() {
  return (
    <section>
      <h1 className="text-3xl font-semibold">History</h1>
      <p className="mt-2 text-muted-foreground">Continue previous coding conversations without losing context.</p>
      <div className="mt-6 space-y-3">
        {["Debug React hydration issue", "Generate SQLAlchemy models", "Review API error handling"].map((item) => (
          <article key={item} className="rounded-lg border border-border bg-surface p-4">
            <h2 className="font-medium">{item}</h2>
            <p className="mt-1 text-sm text-muted-foreground">Last updated recently</p>
          </article>
        ))}
      </div>
    </section>
  );
}
