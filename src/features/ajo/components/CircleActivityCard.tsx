import clsx from "clsx";
import { Card } from "@/shared/components/ui/Card";
import type { CircleActivityItem } from "../ajo.types";

interface CircleActivityCardProps {
  activities: CircleActivityItem[];
}

const dotColors = {
  success: "bg-success",
  primary: "bg-primary",
  danger: "bg-danger",
} as const;

export function CircleActivityCard({ activities }: CircleActivityCardProps) {
  return (
    <Card>
      <h2 className="text-lg font-semibold text-foreground">Circle Activity</h2>

      <ul className="mt-4 space-y-4">
        {activities.map((item) => (
          <li key={item.id} className="flex gap-3">
            <span
              className={clsx(
                "mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full",
                dotColors[item.tone],
              )}
            />
            <div>
              <p className="text-sm font-medium text-foreground">{item.message}</p>
              <p className="text-xs text-foreground/50">{item.timestamp}</p>
            </div>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="mt-5 text-sm font-medium text-primary transition hover:underline"
      >
        View full history
      </button>
    </Card>
  );
}
