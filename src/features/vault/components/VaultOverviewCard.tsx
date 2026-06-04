import clsx from "clsx";
import { TrendingUp } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import type { VaultDetail } from "../vault.types";

interface VaultOverviewCardProps {
  vault: VaultDetail;
}

const progressStyles = {
  standard: "bg-amber-400",
  hard_lock: "bg-primary",
  cooling_off: "bg-orange-400",
  settled: "bg-success",
} as const;

export function VaultOverviewCard({ vault }: VaultOverviewCardProps) {
  const progressKey =
    vault.status === "settled"
      ? "settled"
      : vault.status === "cooling_off"
        ? "cooling_off"
        : vault.type;

  return (
    <Card>
      <p className="text-xs font-semibold uppercase tracking-widest text-foreground/50">
        {vault.status === "settled" ? "Total Payout" : "Vault Balance"}
      </p>
      <p className="mt-2 font-mono text-4xl font-bold tracking-tight text-foreground">
        {formatNgn(vault.status === "settled" ? vault.payoutNgn! : vault.balanceNgn)}
      </p>

      {vault.status === "settled" ? (
        <p className="mt-2 text-sm text-foreground/70">
          {formatNgn(vault.principalNgn!)} principal + {formatNgn(vault.yieldNgn)} yield
        </p>
      ) : vault.yieldNgn > 0 ? (
        <p className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-success">
          <TrendingUp className="h-3.5 w-3.5" />+{formatNgn(vault.yieldNgn)} yield accrued
        </p>
      ) : null}

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-foreground/70">
            {vault.status === "settled" ? "Vault completed" : "Maturity progress"}
          </span>
          <span className="text-foreground/50">{vault.progressPercent}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
          <div
            className={clsx("h-full rounded-full transition-all", progressStyles[progressKey])}
            style={{ width: `${vault.progressPercent}%` }}
          />
        </div>
      </div>

      {vault.coolingOff ? (
        <div className="mt-5 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm leading-relaxed text-orange-900">
          {vault.coolingOff.message}
        </div>
      ) : null}
    </Card>
  );
}
