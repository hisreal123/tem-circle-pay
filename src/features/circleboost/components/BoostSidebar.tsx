import clsx from "clsx";
import { Rocket } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import type { CampaignContributor, CampaignDetail } from "../circleboost.types";

interface BoostSidebarProps {
  campaign: CampaignDetail;
}

export function BoostSidebar({ campaign }: BoostSidebarProps) {
  return (
    <div className="space-y-6">
      <Button variant="success" size="lg" className="w-full">
        <Rocket className="h-4 w-4" />
        Contribute Now
      </Button>

      <Card>
        <h2 className="text-lg font-semibold text-foreground">Top Contributors</h2>
        <ul className="mt-4 space-y-4">
          {campaign.contributors.map((contributor) => (
            <ContributorRow key={contributor.id} contributor={contributor} />
          ))}
        </ul>
        <button
          type="button"
          className="mt-4 text-sm font-medium text-primary transition hover:underline"
        >
          View all {campaign.contributorCount} contributors
        </button>
      </Card>

      <Card className="overflow-hidden p-0">
        <div className="relative aspect-[4/3] bg-gradient-to-br from-amber-900/80 to-stone-800">
          <div className="absolute inset-0 flex items-end p-4">
            <p className="text-sm font-semibold text-white">{campaign.storeImageAlt}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ContributorRow({ contributor }: { contributor: CampaignContributor }) {
  return (
    <li className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={clsx(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
            contributor.avatarColor,
          )}
        >
          {contributor.initials}
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium text-foreground">{contributor.name}</p>
          <p className="text-xs text-foreground/50">{contributor.weightPercent}% weight</p>
        </div>
      </div>
      <p className="shrink-0 font-mono text-sm font-semibold text-success">
        {formatNgn(contributor.amountNgn)}
      </p>
    </li>
  );
}
