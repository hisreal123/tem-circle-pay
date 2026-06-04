import { Users } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import { getFundingPercent } from "../utils/boost-format";
import type { CampaignDetail } from "../circleboost.types";

interface FundingProgressCardProps {
  campaign: CampaignDetail;
}

export function FundingProgressCard({ campaign }: FundingProgressCardProps) {
  const percent = getFundingPercent(campaign.raisedNgn, campaign.targetNgn);

  return (
    <Card>
      <p className="text-xs font-semibold uppercase tracking-widest text-foreground/50">
        Total Raised
      </p>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <p className="font-mono text-2xl font-bold text-foreground">
          {formatNgn(campaign.raisedNgn)}
          <span className="text-base font-medium text-foreground/40">
            {" "}
            / {formatNgn(campaign.targetNgn)}
          </span>
        </p>
        <span className="text-sm font-semibold text-success">{percent}%</span>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-muted">
        <div
          className="h-full rounded-full bg-success transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-sm text-foreground/60">
        <span className="inline-flex items-center gap-1.5">
          <Users className="h-4 w-4" />
          {campaign.contributorCount} contributors
        </span>
        <span>{campaign.daysLeft} days left</span>
      </div>
    </Card>
  );
}
