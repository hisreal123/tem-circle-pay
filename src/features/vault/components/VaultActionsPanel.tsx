import { Lock } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import type { VaultDetail } from "../vault.types";

interface VaultActionsPanelProps {
  vault: VaultDetail;
}

export function VaultActionsPanel({ vault }: VaultActionsPanelProps) {
  if (vault.status === "settled") {
    return (
      <Card>
        <h2 className="text-lg font-semibold text-foreground">Settlement</h2>
        <p className="mt-2 text-sm text-foreground/70">
          This vault has been settled and paid out to your wallet.
        </p>
        <Button variant="outline" className="mt-5 w-full">
          View Receipt
        </Button>
      </Card>
    );
  }

  if (vault.status === "cooling_off") {
    return (
      <Card>
        <h2 className="text-lg font-semibold text-foreground">Unlock Pending</h2>
        <p className="mt-2 text-sm text-foreground/70">
          Your early unlock request is in the cooling-off period.
        </p>
        <Button
          variant="outline"
          className="mt-5 w-full border-orange-300 text-orange-700 hover:bg-orange-50"
        >
          Cancel Unlock
        </Button>
      </Card>
    );
  }

  if (vault.canEarlyUnlock) {
    return (
      <Card>
        <h2 className="text-lg font-semibold text-foreground">Early Unlock</h2>
        <p className="mt-2 text-sm text-foreground/70">
          Standard vaults allow early unlock with a penalty and yield forfeiture.
        </p>
        <Button
          variant="outline"
          className="mt-5 w-full border-amber-300 text-amber-700 hover:bg-amber-50"
        >
          Request Early Unlock
        </Button>
      </Card>
    );
  }

  return (
    <Card className="border-primary/20 bg-primary-soft/30">
      <h2 className="text-lg font-semibold text-foreground">Hard Lock Active</h2>
      <p className="mt-2 inline-flex items-start gap-2 text-sm text-foreground/70">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        {vault.hardLockMessage ?? "This vault cannot be unlocked before maturity."}
      </p>
      {vault.daysRemaining ? (
        <p className="mt-4 text-sm font-semibold text-foreground">
          {vault.daysRemaining} days remaining
        </p>
      ) : null}
    </Card>
  );
}
