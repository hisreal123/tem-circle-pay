import { Sidebar } from "@/shared/components/layout/Sidebar";
import { DashboardShell } from "@/features/dashboard/components/DashboardShell";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-surface-muted">
      <Sidebar />
      <DashboardShell>{children}</DashboardShell>
    </div>
  );
}
