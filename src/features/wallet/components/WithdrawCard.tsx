import { AlertTriangle, ArrowUpFromLine, ChevronDown } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import type { WithdrawRestriction } from "../wallet.types";

interface WithdrawCardProps {
  restriction: WithdrawRestriction;
}

export function WithdrawCard({ restriction }: WithdrawCardProps) {
  return (
    <Card>
      <div className="flex items-center gap-2">
        <ArrowUpFromLine className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Withdraw</h2>
      </div>

      <label className="mt-5 block text-sm font-medium text-foreground/70">
        Select Destination
        <button
          type="button"
          disabled
          className="mt-2 flex w-full items-center justify-between rounded-xl border border-border bg-surface-muted px-4 py-3 text-sm text-foreground/40"
        >
          Choose bank account
          <ChevronDown className="h-4 w-4" />
        </button>
      </label>

      {restriction.disabled ? (
        <div className="mt-5 flex gap-3 rounded-xl border border-danger/20 bg-danger-soft p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger" />
          <div>
            <p className="text-sm font-semibold text-danger">Withdrawals Disabled</p>
            <p className="mt-1 text-sm text-danger/80">{restriction.message}</p>
          </div>
        </div>
      ) : null}
    </Card>
  );
}
