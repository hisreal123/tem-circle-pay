import { AlertTriangle } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";

interface OverdueContributionBannerProps {
  message: string;
  onPayNow?: () => void;
}

export function OverdueContributionBanner({
  message,
  onPayNow,
}: OverdueContributionBannerProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
        <p className="text-sm font-medium leading-relaxed text-amber-900">{message}</p>
      </div>
      <Button
        size="sm"
        className="shrink-0 bg-amber-900 text-white hover:bg-amber-950"
        onClick={onPayNow}
      >
        Pay Now
      </Button>
    </div>
  );
}
