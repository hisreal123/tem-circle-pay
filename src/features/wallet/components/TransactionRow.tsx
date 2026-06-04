import clsx from "clsx";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Gift,
  PiggyBank,
  Receipt,
  RefreshCw,
  Rocket,
} from "lucide-react";
import { Badge } from "@/shared/components/ui/Badge";
import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import type { WalletTransaction } from "../wallet.types";

interface TransactionRowProps {
  transaction: WalletTransaction;
}

const categoryIcons = {
  conversion: RefreshCw,
  ajo: PiggyBank,
  circleboost: Rocket,
  referral: Gift,
  bills: Receipt,
  internal: Rocket,
} as const;

const categoryColors = {
  conversion: "bg-success-soft text-success",
  ajo: "bg-danger-soft text-danger",
  circleboost: "bg-primary-soft text-primary",
  referral: "bg-success-soft text-success",
  bills: "bg-surface-muted text-foreground/60",
  internal: "bg-primary-soft text-primary",
} as const;

const statusVariants = {
  Success: "success",
  Debit: "danger",
  Internal: "primary",
  Reward: "success",
  Bills: "default",
} as const;

export function TransactionRow({ transaction }: TransactionRowProps) {
  const Icon = categoryIcons[transaction.category];
  const isCredit = transaction.type === "credit";
  const statusVariant =
    statusVariants[transaction.statusLabel as keyof typeof statusVariants] ?? "default";

  return (
    <div className="flex items-center gap-3 rounded-xl px-2 py-3 hover:bg-surface-muted">
      <div
        className={clsx(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
          categoryColors[transaction.category],
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">{transaction.title}</p>
        <p className="text-xs text-foreground/50">{transaction.timestamp}</p>
      </div>
      <div className="text-right">
        <p
          className={clsx(
            "font-mono text-sm font-semibold",
            isCredit ? "text-success" : "text-danger",
          )}
        >
          {isCredit ? "+" : ""}
          {formatNgn(Math.abs(transaction.amountNgn))}
        </p>
        <div className="mt-1 flex items-center justify-end gap-1">
          <Badge variant={statusVariant} className="px-2 py-0.5 text-[10px]">
            {transaction.statusLabel}
          </Badge>
          {isCredit ? (
            <ArrowDownLeft className="h-3 w-3 text-success" />
          ) : (
            <ArrowUpRight className="h-3 w-3 text-danger" />
          )}
        </div>
      </div>
    </div>
  );
}
