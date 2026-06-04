import { BadgeCheck, ChevronRight } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";

interface FundsDisbursementCardProps {
  recipientName: string;
  verified: boolean;
}

export function FundsDisbursementCard({
  recipientName,
  verified,
}: FundsDisbursementCardProps) {
  return (
    <Card className="flex items-center justify-between gap-3 py-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-foreground/50">
          Funds Disbursement
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <p className="font-medium text-foreground">{recipientName}</p>
          {verified ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
              <BadgeCheck className="h-3.5 w-3.5" />
              Verified
            </span>
          ) : null}
        </div>
      </div>
      <ChevronRight className="h-5 w-5 shrink-0 text-foreground/30" />
    </Card>
  );
}
