import Link from "next/link";
import { ArrowLeft, Share2 } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { formatNgn } from "@/shared/utils/format-ngn";
import { formatMaturityDate } from "../utils/public-circle-format";
import type { PublicCircleDetail } from "../public-circle.types";

interface PublicCircleHeaderProps {
  circle: PublicCircleDetail;
  onViewRules?: () => void;
}

export function PublicCircleHeader({ circle, onViewRules }: PublicCircleHeaderProps) {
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
            <span className="inline-flex rounded-full bg-primary px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              {circle.state}
            </span>
          </div>
          <p className="mt-1 text-sm text-foreground/60">
            {formatNgn(circle.goalAmountNgn)} goal · Matures{" "}
            {formatMaturityDate(circle.maturityDate)}
          </p>
        </div>
      </div>

      <div className="flex gap-2 lg:shrink-0">
        <Button variant="outline" size="sm" onClick={onViewRules}>
          View Rules
        </Button>
        <Button size="sm">
          <Share2 className="h-4 w-4" />
          Share Circle
        </Button>
      </div>
    </header>
  );
}
