import { Info } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import { getMaturityPercent } from "../utils/public-circle-format";
import type { PublicCircleDetail } from "../public-circle.types";

interface PoolBalanceCardProps {
  circle: PublicCircleDetail;
}

export function PoolBalanceCard({ circle }: PoolBalanceCardProps) {
  const maturityPercent = getMaturityPercent(
    circle.maturityMonthsComplete,
    circle.maturityMonthsTotal,
  );

  return (
    <Card>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-foreground/50">
            Total Pool Balance
          </p>
          <p className="mt-2 font-mono text-3xl font-bold text-primary">
            {formatNgn(circle.totalPoolBalanceNgn)} saved
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800">
            Members: {circle.memberLabel}
          </span>
          <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800">
            Monthly Save: {formatNgn(circle.monthlySaveNgn)} / each
          </span>
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-foreground/70">Maturity Progress</span>
          <span className="text-foreground/50">
            {circle.maturityMonthsComplete} of {circle.maturityMonthsTotal} months complete
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${maturityPercent}%` }}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3">
        <div>
          <p className="text-xs font-medium text-emerald-800">Estimated Yield Share</p>
          <p className="font-mono text-lg font-bold text-success">
            +{formatNgn(circle.estimatedYieldShareNgn)}
          </p>
        </div>
        <Info className="h-4 w-4 text-emerald-600" />
      </div>
    </Card>
  );
}
