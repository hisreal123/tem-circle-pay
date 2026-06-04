"use client";

import type { ReactNode } from "react";
import { TopBar } from "@/shared/components/layout/TopBar";
import {
  DashboardProvider,
  useDashboardContext,
} from "../context/DashboardProvider";

interface DashboardShellProps {
  children: ReactNode;
}

function DashboardShellContent({ children }: DashboardShellProps) {
  const { data } = useDashboardContext();

  return (
    <div className="flex h-screen min-w-0 w-full flex-1 flex-col overflow-hidden bg-surface-muted">
      <TopBar
        userName={data?.user.fullName ?? "Guest"}
        userTier={data ? `Tier ${data.user.tier} Member` : ""}
      />
      <main className="flex min-h-0 flex-1 flex-col overflow-y-auto px-6 py-6 lg:px-8 lg:py-8">
        {children}
      </main>
    </div>
  );
}

export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <DashboardProvider>
      <DashboardShellContent>{children}</DashboardShellContent>
    </DashboardProvider>
  );
}
