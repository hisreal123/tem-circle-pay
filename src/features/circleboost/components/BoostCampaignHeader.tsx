import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { CampaignDetail } from "../circleboost.types";
import { formatCloseDate } from "../utils/boost-format";

interface BoostCampaignHeaderProps {
  campaign: CampaignDetail;
}

export function BoostCampaignHeader({ campaign }: BoostCampaignHeaderProps) {
  return (
    <header className="flex items-start gap-4">
      <Link
        href="/"
        className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-foreground/70 transition hover:bg-surface-muted"
        aria-label="Back to dashboard"
      >
        <ArrowLeft className="h-4 w-4" />
      </Link>

      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {campaign.title}
          </h1>
          {campaign.state === "live" ? (
            <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Live
            </span>
          ) : null}
        </div>
        <p className="mt-1 text-sm text-foreground/60">
          by {campaign.creatorName} · Closes {formatCloseDate(campaign.closesAt)}
        </p>
      </div>
    </header>
  );
}
