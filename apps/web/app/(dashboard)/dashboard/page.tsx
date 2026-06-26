import { Activity, FileCode2, FolderKanban, MessageSquareText } from "lucide-react";

const metrics = [
  { label: "Projects", value: "12", icon: FolderKanban },
  { label: "Conversations", value: "48", icon: MessageSquareText },
  { label: "Generated files", value: "126", icon: FileCode2 },
  { label: "Reviews", value: "31", icon: Activity }
];

export default function DashboardPage() {
  return (
    <section>
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      <p className="mt-2 text-muted-foreground">A clean overview of your coding work.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <article key={metric.label} className="rounded-lg border border-border bg-surface p-5">
            <metric.icon size={20} className="text-primary" />
            <p className="mt-4 text-3xl font-semibold">{metric.value}</p>
            <p className="text-sm text-muted-foreground">{metric.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
