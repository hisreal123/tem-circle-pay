import clsx from "clsx";
import Link from "next/link";
import { CheckCircle2, Star } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import { formatVaultDate, formatVaultTypeLabel } from "../utils/vault-format";
import type { CompletedVault } from "../vault.types";

interface CompletedVaultRowProps {
  vault: CompletedVault;
}

export function CompletedVaultRow({ vault }: CompletedVaultRowProps) {
  return (
    <Link href={`/vault/${vault.id}`}>
      <Card
        className={clsx(
          "flex flex-col gap-4 border-l-4 border-l-success transition hover:shadow-md sm:flex-row sm:items-center sm:justify-between",
        )}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold text-foreground">{vault.name}</h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-success">
              <CheckCircle2 className="h-3 w-3" />
              Settled
            </span>
          </div>
          <p className="mt-2 text-sm text-foreground/70">
            {formatNgn(vault.principalNgn)} + {formatNgn(vault.yieldNgn)} yield ={" "}
            <span className="font-semibold text-foreground">
              {formatNgn(vault.payoutNgn)} paid out
            </span>
          </p>
          <p className="mt-1 text-xs text-foreground/50">
            {formatVaultDate(vault.settledDate)} · {formatVaultTypeLabel(vault.type)}
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-success">
            <Star className="h-4 w-4 fill-success/20" />+{vault.trustPointsEarned} trust points
            earned
          </p>
          <span className="text-sm font-medium text-primary">View Receipt</span>
        </div>
      </Card>
    </Link>
  );
}
