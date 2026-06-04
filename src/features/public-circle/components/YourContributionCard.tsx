import { Clock } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import type { PublicCircleDetail } from "../public-circle.types";

interface YourContributionCardProps {
  contribution: PublicCircleDetail["userContribution"];
  onConfirm?: () => void;
  confirming?: boolean;
}

export function YourContributionCard({
  contribution,
  onConfirm,
  confirming = false,
}: YourContributionCardProps) {
  return (
    <Card>
      <h2 className="text-lg font-semibold text-foreground">Your Contribution</h2>

      <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-foreground/50">
        Your Balance
      </p>
      <p className="mt-1 font-mono text-3xl font-bold text-primary">
        {formatNgn(contribution.balanceNgn)}
      </p>

      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <div>
          <p className="text-foreground/50">Yield share</p>
          <p className="font-mono font-semibold text-success">
            +{formatNgn(contribution.yieldShareNgn)}
          </p>
        </div>
        <div>
          <p className="text-foreground/50">Consistency</p>
          <p className="font-semibold text-foreground">
            {contribution.consistencyPercent}%
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
          Next Due Date
        </p>
        <p className="mt-1 font-mono text-xl font-bold text-foreground">
          {formatNgn(contribution.nextDueAmountNgn)}
        </p>
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-danger">
          <Clock className="h-4 w-4" />
          Deadline {contribution.daysUntilDeadline} days left
        </p>
      </div>

      <Button
        size="lg"
        className="mt-5 w-full"
        onClick={onConfirm}
        disabled={confirming}
      >
        {confirming ? "Processing..." : "Confirm Contribution"}
      </Button>
    </Card>
  );
}
