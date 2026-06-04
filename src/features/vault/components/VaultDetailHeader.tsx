import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import clsx from "clsx";
import { Badge } from "@/shared/components/ui/Badge";
import {
  formatVaultDate,
  formatVaultTypeLabel,
  getVaultBadgeLabel,
} from "../utils/vault-format";
import type { VaultDetail } from "../vault.types";

interface VaultDetailHeaderProps {
  vault: VaultDetail;
}

const badgeVariant = {
  standard: "warning" as const,
  hard_lock: "primary" as const,
  cooling_off: "warning" as const,
  settled: "success" as const,
};

export function VaultDetailHeader({ vault }: VaultDetailHeaderProps) {
  const statusKey =
    vault.status === "settled"
      ? "settled"
      : vault.status === "cooling_off"
        ? "cooling_off"
        : vault.type;

  return (
    <header className="flex items-start gap-4">
      <Link
        href="/vault"
        className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-foreground/70 transition hover:bg-surface-muted"
        aria-label="Back to vaults"
      >
        <ArrowLeft className="h-4 w-4" />
      </Link>

      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{vault.name}</h1>
          <Badge
            variant={badgeVariant[statusKey]}
            className={clsx(
              "uppercase tracking-wide",
              vault.type === "hard_lock" &&
                vault.status === "active" &&
                "bg-primary-soft text-primary",
            )}
          >
            {vault.type === "hard_lock" && vault.status === "active" ? (
              <Lock className="mr-1 h-3 w-3" />
            ) : null}
            {getVaultBadgeLabel(vault.type, vault.status)}
          </Badge>
        </div>
        <p className="mt-1 text-sm text-foreground/60">
          {vault.status === "settled"
            ? `Settled ${formatVaultDate(vault.settledDate!)} · ${formatVaultTypeLabel(vault.type)}`
            : vault.statusLabel ?? `Matures ${formatVaultDate(vault.maturityDate)}`}
        </p>
      </div>
    </header>
  );
}
