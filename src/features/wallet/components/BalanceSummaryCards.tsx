import { Clock, Lock, Users } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import { formatNgnCompact } from "@/shared/utils/format-ngn";
import type { WalletBalances } from "../wallet.types";

interface BalanceSummaryCardsProps {
  balances: WalletBalances;
}

const items = [
  {
    key: "locked",
    label: "Locked in Circles",
    icon: Users,
    color: "text-primary bg-primary-soft",
    getValue: (b: WalletBalances) => b.lockedInCirclesNgn,
  },
  {
    key: "vaults",
    label: "In Vaults",
    icon: Lock,
    color: "text-success bg-success-soft",
    getValue: (b: WalletBalances) => b.inVaultsNgn,
  },
  {
    key: "pending",
    label: "Pending Payouts",
    icon: Clock,
    color: "text-amber-700 bg-amber-50",
    getValue: (b: WalletBalances) => b.pendingPayoutsNgn,
  },
] as const;

export function BalanceSummaryCards({ balances }: BalanceSummaryCardsProps) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.key} className="flex items-center justify-between gap-3 py-4">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <p className="text-sm font-medium text-foreground/70">{item.label}</p>
            </div>
            <p className="font-mono text-sm font-bold text-foreground">
              {formatNgnCompact(item.getValue(balances))}
            </p>
          </Card>
        );
      })}
    </div>
  );
}
