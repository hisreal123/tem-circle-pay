import {
  ArrowDownLeft,
  ArrowUpRight,
  Filter,
  PiggyBank,
  Receipt,
  Tv,
  Wallet,
} from "lucide-react";
import clsx from "clsx";
import { Button } from "@/shared/components/ui/Button";
import { formatNgn } from "@/shared/utils/format-ngn";
import type { ActivityItem } from "../dashboard.types";

interface RecentActivityFeedProps {
  items: ActivityItem[];
}

const categoryIcons = {
  subscription: Tv,
  transfer: ArrowDownLeft,
  bill: Receipt,
  ajo: PiggyBank,
  topup: Wallet,
} as const;

const categoryColors = {
  subscription: "bg-red-100 text-red-600",
  transfer: "bg-success-soft text-success",
  bill: "bg-amber-100 text-amber-700",
  ajo: "bg-primary-soft text-primary",
  topup: "bg-success-soft text-success",
} as const;

export function RecentActivityFeed({ items }: RecentActivityFeedProps) {
  return (
    <div className="flex h-full flex-col bg-surface">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="font-semibold text-foreground">Recent Activity</h2>
        <button
          type="button"
          className="rounded-lg p-2 text-foreground/50 hover:bg-surface-muted"
          aria-label="Filter activity"
        >
          <Filter className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
        {items.map((item) => {
          const Icon = categoryIcons[item.category];
          const isCredit = item.type === "credit";

          return (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-xl px-2 py-3 hover:bg-surface-muted"
            >
              <div
                className={clsx(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                  categoryColors[item.category],
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{item.title}</p>
                <p className="text-xs text-foreground/50">{item.timestamp}</p>
              </div>
              <div className="text-right">
                <p
                  className={clsx(
                    "text-sm font-semibold",
                    isCredit ? "text-success" : "text-danger",
                  )}
                >
                  {isCredit ? "+" : ""}
                  {formatNgn(Math.abs(item.amountNgn))}
                </p>
                {isCredit ? (
                  <ArrowDownLeft className="ml-auto h-3 w-3 text-success" />
                ) : (
                  <ArrowUpRight className="ml-auto h-3 w-3 text-danger" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-border p-4">
        <Button variant="secondary" className="w-full">
          Download Statement
        </Button>
      </div>
    </div>
  );
}
