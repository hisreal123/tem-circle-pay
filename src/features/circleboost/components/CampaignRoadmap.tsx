import clsx from "clsx";
import { Check, Lock, Vote } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import type { CampaignMilestone } from "../circleboost.types";

interface CampaignRoadmapProps {
  milestones: CampaignMilestone[];
}

export function CampaignRoadmap({ milestones }: CampaignRoadmapProps) {
  return (
    <Card>
      <h2 className="text-lg font-semibold text-foreground">Campaign Roadmap</h2>

      <ol className="mt-6 space-y-0">
        {milestones.map((milestone, index) => {
          const isLast = index === milestones.length - 1;

          return (
            <li key={milestone.id} className="relative flex gap-4 pb-8 last:pb-0">
              {!isLast ? (
                <span className="absolute left-[15px] top-8 h-[calc(100%-1rem)] w-px bg-border" />
              ) : null}

              <div
                className={clsx(
                  "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
                  milestone.state === "completed" && "border-success bg-success text-white",
                  milestone.state === "voting" && "border-amber-400 bg-amber-50 text-amber-600",
                  milestone.state === "locked" && "border-border bg-surface-muted text-foreground/30",
                )}
              >
                {milestone.state === "completed" ? (
                  <Check className="h-4 w-4" />
                ) : milestone.state === "voting" ? (
                  <Vote className="h-4 w-4" />
                ) : (
                  <Lock className="h-3.5 w-3.5" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className={clsx(
                      "font-medium",
                      milestone.state === "locked"
                        ? "text-foreground/40"
                        : "text-foreground",
                    )}
                  >
                    {milestone.title}
                  </p>
                  {milestone.state === "completed" ? (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold uppercase text-emerald-700">
                      Completed
                    </span>
                  ) : null}
                  {milestone.state === "voting" ? (
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold uppercase text-amber-700">
                      Voting Active
                    </span>
                  ) : null}
                </div>

                {milestone.state === "voting" && milestone.voteApprovalPercent !== undefined ? (
                  <div className="mt-4 rounded-xl border border-border bg-surface-muted/60 p-4">
                    {milestone.description ? (
                      <p className="text-sm text-foreground/70">{milestone.description}</p>
                    ) : null}
                    <div className="mt-3 flex items-center justify-between text-xs text-foreground/50">
                      <span>Approval progress</span>
                      <span>{milestone.voteApprovalPercent}%</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface">
                      <div
                        className="h-full rounded-full bg-amber-400"
                        style={{ width: `${milestone.voteApprovalPercent}%` }}
                      />
                    </div>
                    <Button variant="outline" size="sm" className="mt-4">
                      Cast Your Vote
                    </Button>
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
