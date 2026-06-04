import { AlertCircle } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";

interface DebtGraceBannerProps {
  message: string;
  onRepay?: () => void;
}

export function DebtGraceBanner({ message, onRepay }: DebtGraceBannerProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl bg-[#e63530] px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
        <p className="text-sm font-medium leading-relaxed">{message}</p>
      </div>
      <Button
        variant="secondary"
        size="sm"
        className="shrink-0 border-0 bg-white text-[#e63530] hover:bg-white/90"
        onClick={onRepay}
      >
        Repay Now
      </Button>
    </div>
  );
}
