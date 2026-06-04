import { Card } from "@/shared/components/ui/Card";
import type { PublicCircleDetail } from "../public-circle.types";

interface CircleStabilityCardProps {
  stability: PublicCircleDetail["circleStability"];
}

export function CircleStabilityCard({ stability }: CircleStabilityCardProps) {
  const maxBar = Math.max(...stability.bars, 1);

  return (
    <Card className="border-sky-100 bg-sky-50/60">
      <h2 className="text-lg font-semibold text-foreground">Circle Stability</h2>

      <div className="mt-5 flex h-24 items-end gap-2">
        {stability.bars.map((value, index) => (
          <div
            key={index}
            className="flex-1 rounded-t-md bg-sky-400/80 transition-all"
            style={{ height: `${(value / maxBar) * 100}%` }}
          />
        ))}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-foreground/70">
        The circle health is{" "}
        <span className="font-semibold text-foreground">{stability.health}</span>.{" "}
        {stability.paidOnTimeCount}/{stability.totalMembers} members paid on time this month.
      </p>
    </Card>
  );
}
