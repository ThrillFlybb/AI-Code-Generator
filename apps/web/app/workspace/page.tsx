import { AppShell } from "@/components/layout/app-shell";
import { WorkspaceClient } from "@/components/workspace/workspace-client";

export default function WorkspacePage() {
  return (
    <AppShell>
      <WorkspaceClient />
    </AppShell>
  );
}
