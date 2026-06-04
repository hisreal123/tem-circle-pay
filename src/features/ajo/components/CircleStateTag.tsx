import clsx from "clsx";
import type { AjoCircleState } from "../ajo.types";

interface CircleStateTagProps {
  state: AjoCircleState;
}

const labels: Record<AjoCircleState, string> = {
  pending: "PENDING",
  active: "ACTIVE",
  completed: "COMPLETED",
  cancelled: "CANCELLED",
};

export function CircleStateTag({ state }: CircleStateTagProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide",
        state === "active"
          ? "bg-[#ffe8e6] text-[#e63530]"
          : "bg-surface-muted text-foreground/60",
      )}
    >
      {labels[state]}
    </span>
  );
}
