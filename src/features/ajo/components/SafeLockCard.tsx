import { Info, Lock } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import type { AjoCircleDetail } from "../ajo.types";

interface SafeLockCardProps {
  safeLock: AjoCircleDetail["safeLock"];
}

export function SafeLockCard({ safeLock }: SafeLockCardProps) {
  return (
    <Card className="relative overflow-hidden border-primary/20 bg-primary-soft/40">
      <Lock className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 text-primary/10" />

      <div className="relative flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Lock className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-semibold text-foreground">SafeLock Reserve</h2>
          <p className="mt-2 text-sm leading-relaxed text-foreground/70">
            SafeLock:{" "}
            <span className="font-mono font-medium text-foreground">
              {formatNgn(safeLock.reservedNgn)}
            </span>{" "}
            reserved · {safeLock.percentOfCommitment}% of total commitment. This amount is held
            to guarantee your participation.
          </p>
          <p className="mt-3 flex items-start gap-2 text-xs text-foreground/50">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            Refunded upon successful completion of the cycle.
          </p>
        </div>
      </div>
    </Card>
  );
}
