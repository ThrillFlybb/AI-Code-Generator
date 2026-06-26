export default function ProfilePage() {
  return (
    <section>
      <h1 className="text-3xl font-semibold">Profile</h1>
      <p className="mt-2 text-muted-foreground">Your account and workspace identity.</p>
      <div className="mt-6 rounded-lg border border-border bg-surface p-6">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground">CP</div>
        <h2 className="mt-4 font-medium">CodePilot User</h2>
        <p className="text-sm text-muted-foreground">developer@example.com</p>
      </div>
    </section>
  );
}
