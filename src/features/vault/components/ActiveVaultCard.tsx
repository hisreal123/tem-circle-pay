import clsx from "clsx";
import { Lock, MoreVertical, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import { formatVaultDate } from "../utils/vault-format";
import type { ActiveVault } from "../vault.types";

interface ActiveVaultCardProps {
  vault: ActiveVault;
}

const badgeStyles = {
  standard: "bg-amber-100 text-amber-800",
  hard_lock: "bg-primary-soft text-primary",
  cooling_off: "bg-orange-100 text-orange-800",
} as const;

const progressStyles = {
  standard: "bg-amber-400",
  hard_lock: "bg-primary",
  cooling_off: "bg-orange-400",
} as const;

const borderStyles = {
  standard: "border-l-amber-400",
  hard_lock: "border-l-primary",
  cooling_off: "border-l-orange-400",
} as const;

function getBadgeKey(vault: ActiveVault): keyof typeof badgeStyles {
  if (vault.status === "cooling_off") return "cooling_off";
  return vault.type;
}

export function ActiveVaultCard({ vault }: ActiveVaultCardProps) {
  const badgeKey = getBadgeKey(vault);
  const badgeLabel =
    vault.status === "cooling_off"
      ? "Cooling Off"
      : vault.type === "hard_lock"
        ? "Hard Lock"
        : "Standard";

  return (
    <Card
      className={clsx(
        "relative flex h-full flex-col border-l-4 p-0 transition hover:shadow-md",
        borderStyles[badgeKey],
      )}
    >
      <div className="flex items-start justify-between gap-3 px-5 pt-5">
        <span
          className={clsx(
            "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide",
            badgeStyles[badgeKey],
          )}
        >
          {vault.type === "hard_lock" && vault.status !== "cooling_off" ? (
            <Lock className="h-3 w-3" />
          ) : null}
          {badgeLabel}
        </span>
        <button
          type="button"
          className="rounded-lg p-1 text-foreground/40 hover:bg-surface-muted hover:text-foreground"
          aria-label="Vault options"
          onClick={(event) => event.stopPropagation()}
        >
          <MoreVertical className="h-4 w-4" />
        </button>
      </div>

      <Link href={`/vault/${vault.id}`} className="flex flex-1 flex-col px-5 pb-5">
        <h3 className="mt-4 text-lg font-semibold text-foreground">{vault.name}</h3>
        <p className="mt-1 text-sm text-foreground/50">
          {vault.statusLabel ?? `Matures ${formatVaultDate(vault.maturityDate)}`}
        </p>

        <p className="mt-5 font-mono text-3xl font-bold tracking-tight text-foreground">
          {formatNgn(vault.balanceNgn)}
        </p>

        {vault.yieldNgn > 0 ? (
          <p className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-success">
            <TrendingUp className="h-3.5 w-3.5" />+{formatNgn(vault.yieldNgn)} yield
          </p>
        ) : null}

        {vault.coolingOff ? (
          <div className="mt-4 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2.5 text-xs leading-relaxed text-orange-900">
            {vault.coolingOff.message}
          </div>
        ) : null}

        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-surface-muted">
          <div
            className={clsx("h-full rounded-full transition-all", progressStyles[badgeKey])}
            style={{ width: `${vault.progressPercent}%` }}
          />
        </div>

        {vault.hardLockMessage ? (
          <div className="mt-4 flex items-center justify-between gap-2 text-xs text-foreground/60">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5" />
              {vault.hardLockMessage}
            </span>
            {vault.daysRemaining ? (
              <span className="font-medium">{vault.daysRemaining} days remaining</span>
            ) : null}
          </div>
        ) : null}
      </Link>

      {vault.canEarlyUnlock ? (
        <div className="border-t border-border px-5 py-4">
          <Button
            variant="outline"
            className="w-full border-amber-300 text-amber-700 hover:bg-amber-50"
            onClick={(event) => event.stopPropagation()}
          >
            Request Early Unlock
          </Button>
        </div>
      ) : null}

      {vault.status === "cooling_off" ? (
        <div className="border-t border-border px-5 py-4">
          <Button
            variant="outline"
            className="w-full border-orange-300 text-orange-700 hover:bg-orange-50"
            onClick={(event) => event.stopPropagation()}
          >
            Cancel Unlock
          </Button>
        </div>
      ) : null}
    </Card>
  );
}
