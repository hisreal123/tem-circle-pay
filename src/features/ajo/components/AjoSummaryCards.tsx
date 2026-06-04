"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import { formatCountdown, getInitials } from "../utils/ajo-format";
import type { AjoCircleDetail } from "../ajo.types";

interface AjoSummaryCardsProps {
  circle: AjoCircleDetail;
}

export function AjoSummaryCards({ circle }: AjoSummaryCardsProps) {
  const [countdown, setCountdown] = useState(() =>
    formatCountdown(circle.nextContributionDeadline),
  );

  useEffect(() => {
    const update = () => setCountdown(formatCountdown(circle.nextContributionDeadline));
    update();
    const interval = setInterval(update, 60_000);
    return () => clearInterval(interval);
  }, [circle.nextContributionDeadline]);

  const cycleProgress = (circle.currentCycle / circle.totalCycles) * 100;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <p className="text-xs font-semibold uppercase tracking-widest text-foreground/50">
          Total Pot Size
        </p>
        <p className="mt-2 font-mono text-3xl font-bold text-foreground">
          {formatNgn(circle.totalPotNgn)}
        </p>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-foreground/70">Cycle Progress</span>
            <span className="text-foreground/50">
              Cycle {circle.currentCycle} of {circle.totalCycles}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
            <div
              className="h-full rounded-full bg-[#e63530] transition-all"
              style={{ width: `${cycleProgress}%` }}
            />
          </div>
        </div>
      </Card>

      <Card>
        <p className="text-xs font-semibold uppercase tracking-widest text-foreground/50">
          Next Payout
        </p>
        <div className="mt-4 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-primary">
            {getInitials(circle.nextPayout.memberName)}
          </div>
          <div>
            <p className="font-semibold text-foreground">{circle.nextPayout.memberName}</p>
            <p className="text-sm text-foreground/50">
              Slot {circle.nextPayout.slotNumber} · This Cycle
            </p>
          </div>
        </div>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-700">
          <Clock className="h-4 w-4" />
          {countdown.label}
        </div>
      </Card>
    </div>
  );
}
