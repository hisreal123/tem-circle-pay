import { Card } from "@/shared/components/ui/Card";
import { Badge } from "@/shared/components/ui/Badge";
import { ProgressBar } from "@/shared/components/ui/ProgressBar";
import type { DashboardTrust } from "../dashboard.types";

interface TrustScoreCardProps {
  trust: DashboardTrust;
}

export function TrustScoreCard({ trust }: TrustScoreCardProps) {
  return (
    <Card className="h-full">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="label mb-2">Trust Score</p>
          <p className="amount-lg mt-1 text-foreground">
            {trust.score}
            <span className="text-lg font-medium text-foreground/40">/{trust.maxScore}</span>
          </p>
        </div>
        <Badge variant="success" className="trust-tier-3">
          {trust.tierLabel}
        </Badge>
      </div>
      <div className="mt-5">
        <ProgressBar
          value={trust.progressPercent}
          label={`Tier ${trust.nextTier}`}
          barClassName="progress-fill-accent"
        />
      </div>
    </Card>
  );
}
