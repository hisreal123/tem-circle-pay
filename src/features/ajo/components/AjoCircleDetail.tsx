"use client";

import { useCallback } from "react";
import { useAjoCircle } from "../hooks/useAjoCircle";
import { useContribute } from "../hooks/useContribute";
import { AjoCircleHeader } from "./AjoCircleHeader";
import { AjoSummaryCards } from "./AjoSummaryCards";
import { CircleActivityCard } from "./CircleActivityCard";
import { DebtGraceBanner } from "./DebtGraceBanner";
import { MemberSlotList } from "./MemberSlotList";
import { NextContributionCard } from "./NextContributionCard";
import { SafeLockCard } from "./SafeLockCard";

interface AjoCircleDetailProps {
  circleId: string;
}

export function AjoCircleDetail({ circleId }: AjoCircleDetailProps) {
  const { circle, loading, error } = useAjoCircle(circleId);
  const { contribute, loading: confirming } = useContribute(circleId);

  const handleConfirm = useCallback(async () => {
    if (!circle) return;
    await contribute({ amountNgn: circle.userContribution.amountNgn });
  }, [circle, contribute]);

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center p-8 text-foreground/50">
        Loading circle...
      </div>
    );
  }

  if (error || !circle) {
    return (
      <div className="flex flex-1 items-center justify-center p-8 text-danger">
        {error ?? "Circle not found"}
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
        {circle.debtAlert ? (
          <DebtGraceBanner message={circle.debtAlert.message} />
        ) : null}

        <AjoCircleHeader circle={circle} />

        <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <AjoSummaryCards circle={circle} />
            <MemberSlotList members={circle.members} totalSlots={circle.totalSlots} />
          </div>

          <div className="space-y-6">
            <NextContributionCard
              circle={circle}
              onConfirm={handleConfirm}
              confirming={confirming}
            />
            <SafeLockCard safeLock={circle.safeLock} />
            <CircleActivityCard activities={circle.activities} />
          </div>
        </div>
    </div>
  );
}
