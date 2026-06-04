"use client";

import { useCallback, useState } from "react";
import { useContribute } from "../hooks/useContribute";
import { usePublicCircle } from "../hooks/usePublicCircle";
import { CircleStabilityCard } from "./CircleStabilityCard";
import { DangerZoneCard } from "./DangerZoneCard";
import { MemberContributionsTable } from "./MemberContributionsTable";
import { OverdueContributionBanner } from "./OverdueContributionBanner";
import { PoolBalanceCard } from "./PoolBalanceCard";
import { PublicCircleHeader } from "./PublicCircleHeader";
import { PublicCircleRulesPanel } from "./PublicCircleRulesPanel";
import { YieldCalculationAccordion } from "./YieldCalculationAccordion";
import { YourContributionCard } from "./YourContributionCard";

interface PublicCircleDetailProps {
  circleId: string;
}

export function PublicCircleDetail({ circleId }: PublicCircleDetailProps) {
  const { circle, loading, error } = usePublicCircle(circleId);
  const { contribute, loading: confirming } = useContribute(circleId);
  const [rulesOpen, setRulesOpen] = useState(false);

  const handleConfirm = useCallback(async () => {
    if (!circle) return;
    await contribute({ amountNgn: circle.userContribution.nextDueAmountNgn });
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
    <>
      <div className="w-full space-y-6">
        <PublicCircleHeader
          circle={circle}
          onViewRules={() => setRulesOpen(true)}
        />

        {circle.overdueAlert ? (
          <OverdueContributionBanner
            message={circle.overdueAlert.message}
            onPayNow={handleConfirm}
          />
        ) : null}

        <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <PoolBalanceCard circle={circle} />
            <MemberContributionsTable
              members={circle.members}
              memberCount={circle.memberCount}
            />
            <YieldCalculationAccordion summary={circle.yieldCalculationSummary} />
          </div>

          <div className="space-y-6">
            <YourContributionCard
              contribution={circle.userContribution}
              onConfirm={handleConfirm}
              confirming={confirming}
            />
            <DangerZoneCard warnings={circle.earlyExitWarnings} />
            <CircleStabilityCard stability={circle.circleStability} />
          </div>
        </div>
      </div>

      <PublicCircleRulesPanel
        rules={circle.rules}
        open={rulesOpen}
        onClose={() => setRulesOpen(false)}
      />
    </>
  );
}
