import clsx from "clsx";
import { TrendingDown, TrendingUp } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import type { ConversionRateEntry } from "../wallet.types";

interface ConversionHistoryCardProps {
  entries: ConversionRateEntry[];
}

export function ConversionHistoryCard({ entries }: ConversionHistoryCardProps) {
  const maxRate = Math.max(...entries.map((e) => e.rate));
  const minRate = Math.min(...entries.map((e) => e.rate));
  const range = maxRate - minRate || 1;

  return (
    <Card>
      <h2 className="text-lg font-semibold text-foreground">Conversion History</h2>

      <div className="mt-4 flex h-16 items-end gap-2">
        {entries.map((entry) => {
          const height = ((entry.rate - minRate) / range) * 100;
          return (
            <div key={entry.id} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={clsx(
                  "w-full rounded-t-md",
                  entry.trend === "up" ? "bg-success/70" : "bg-danger/50",
                )}
                style={{ height: `${Math.max(height, 20)}%` }}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-4 space-y-3">
        {entries.map((entry) => (
          <div key={entry.id} className="flex items-center justify-between gap-3 text-sm">
            <span className="text-foreground/50">{entry.label}</span>
            <span className="inline-flex items-center gap-2 font-mono font-medium text-foreground">
              1 USDT = ₦{entry.rate.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
              {entry.trend === "up" ? (
                <TrendingUp className="h-3.5 w-3.5 text-success" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 text-danger" />
              )}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
