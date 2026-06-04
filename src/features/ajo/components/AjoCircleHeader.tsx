import Link from "next/link";
import { ArrowLeft, Settings, Share2 } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { formatNgn } from "@/shared/utils/format-ngn";
import { CircleStateTag } from "./CircleStateTag";
import { formatCycleInterval } from "../utils/ajo-format";
import type { AjoCircleDetail } from "../ajo.types";

interface AjoCircleHeaderProps {
  circle: AjoCircleDetail;
}

export function AjoCircleHeader({ circle }: AjoCircleHeaderProps) {
  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
      <div className="flex items-start gap-4">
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
              {circle.name}
            </h1>
            <CircleStateTag state={circle.state} />
          </div>
          <p className="mt-1 text-sm text-foreground/60">
            <span className="font-mono font-medium text-foreground">
              {formatNgn(circle.contributionAmountNgn)}
            </span>
            {" · "}
            {formatCycleInterval(circle.cycleInterval)}
          </p>
        </div>
      </div>

      <div className="flex gap-2 lg:shrink-0">
        <Button variant="outline" size="sm">
          <Share2 className="h-4 w-4" />
          Share
        </Button>
        <Button variant="outline" size="sm">
          <Settings className="h-4 w-4" />
          Manage
        </Button>
      </div>
    </header>
  );
}
