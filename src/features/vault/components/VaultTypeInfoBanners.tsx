"use client";

import { useState } from "react";
import { Info, Lock, X } from "lucide-react";
import clsx from "clsx";
import type { VaultTypeInfo } from "../vault.types";

interface VaultTypeInfoBannersProps {
  items: VaultTypeInfo[];
}

const variantStyles = {
  standard: {
    border: "border-l-amber-400",
    icon: "text-amber-600",
    bg: "bg-amber-50/80",
  },
  hard_lock: {
    border: "border-l-primary",
    icon: "text-primary",
    bg: "bg-primary-soft/50",
  },
} as const;

export function VaultTypeInfoBanners({ items }: VaultTypeInfoBannersProps) {
  const [dismissed, setDismissed] = useState<string[]>([]);
  const visible = items.filter((item) => !dismissed.includes(item.id));

  if (visible.length === 0) return null;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {visible.map((item) => {
        const styles = variantStyles[item.variant];
        const Icon = item.variant === "hard_lock" ? Lock : Info;

        return (
          <div
            key={item.id}
            className={clsx(
              "flex items-start justify-between gap-3 rounded-xl border border-border border-l-4 px-4 py-3",
              styles.border,
              styles.bg,
            )}
          >
            <div className="flex items-start gap-3">
              <Icon className={clsx("mt-0.5 h-4 w-4 shrink-0", styles.icon)} />
              <div>
                <p className="text-sm font-semibold text-foreground">{item.title}</p>
                <p className="mt-0.5 text-sm text-foreground/70">{item.description}</p>
              </div>
            </div>
            {item.dismissible ? (
              <button
                type="button"
                onClick={() => setDismissed((current) => [...current, item.id])}
                className="rounded-lg p-1 text-foreground/40 hover:bg-surface hover:text-foreground"
                aria-label={`Dismiss ${item.title}`}
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
