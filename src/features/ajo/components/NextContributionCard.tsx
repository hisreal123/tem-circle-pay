"use client";

import { useEffect, useState } from "react";
import { Clock, CreditCard } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import { formatCountdown } from "../utils/ajo-format";
import type { AjoCircleDetail } from "../ajo.types";

interface NextContributionCardProps {
  circle: AjoCircleDetail;
  onConfirm?: () => void;
  confirming?: boolean;
}

export function NextContributionCard({
  circle,
  onConfirm,
  confirming = false,
}: NextContributionCardProps) {
  const [countdown, setCountdown] = useState(() =>
    formatCountdown(circle.userContribution.dueDate),
  );

  useEffect(() => {
    const update = () => setCountdown(formatCountdown(circle.userContribution.dueDate));
    update();
    const interval = setInterval(update, 60_000);
    return () => clearInterval(interval);
  }, [circle.userContribution.dueDate]);

  return (
    <Card>
      <h2 className="text-lg font-semibold text-foreground">Next Contribution</h2>

      <p className="mt-4 font-mono text-3xl font-bold text-foreground">
        {formatNgn(circle.userContribution.amountNgn)}
      </p>

      <div className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-danger">
        <Clock className="h-4 w-4" />
        Due in {countdown.days > 0 ? `${countdown.days} days` : `${countdown.hours} hours`}
      </div>

      <div className="mt-6 space-y-3 border-t border-border pt-4 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-foreground/50">Circle ID</span>
          <span className="font-mono font-medium text-foreground">{circle.circleCode}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-foreground/50">Payment Method</span>
          <span className="inline-flex items-center gap-2 font-medium text-foreground">
            <CreditCard className="h-4 w-4 text-foreground/40" />
            •••• {circle.paymentMethod.last4}
          </span>
        </div>
      </div>

      <Button
        variant="primary"
        size="lg"
        className="mt-6 w-full"
        onClick={onConfirm}
        disabled={confirming}
      >
        {confirming ? "Processing..." : "Confirm Contribution"}
      </Button>

      <button
        type="button"
        className="mt-4 w-full text-center text-sm text-foreground/50 transition hover:text-foreground"
      >
        Having trouble? Use SafeLock
      </button>
    </Card>
  );
}
