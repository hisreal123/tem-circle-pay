"use client";

import { Bell, CircleHelp, Search } from "lucide-react";

interface TopBarProps {
  userName: string;
  userTier: string;
}

export function TopBar({ userName, userTier }: TopBarProps) {
  return (
    <header className="flex w-full shrink-0 items-center gap-4 border-b border-border bg-surface px-6 py-4 lg:px-8">
      <div className="relative min-w-0 flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
        <input
          type="search"
          placeholder="Search transactions, savings..."
          className="w-full max-w-xl rounded-xl border border-border bg-surface-muted py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-3">
        <button
          type="button"
          className="relative rounded-xl p-2 text-foreground/60 hover:bg-surface-muted"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger" />
        </button>
        <button
          type="button"
          className="rounded-xl p-2 text-foreground/60 hover:bg-surface-muted"
          aria-label="Help"
        >
          <CircleHelp className="h-5 w-5" />
        </button>

        <div className="ml-2 flex items-center gap-3 border-l border-border pl-4">
          <div className="text-right">
            <p className="text-sm font-semibold text-foreground">{userName}</p>
            <p className="text-xs text-foreground/50">{userTier}</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-primary">
            {userName
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)}
          </div>
        </div>
      </div>
    </header>
  );
}
