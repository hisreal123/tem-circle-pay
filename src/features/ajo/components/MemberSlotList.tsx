import clsx from "clsx";
import { AlertCircle, Crown } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import {
  formatSlotNumber,
  getInitials,
  getMemberStateClass,
  getMemberStateLabel,
} from "../utils/ajo-format";
import type { AjoCircleDetail } from "../ajo.types";

interface MemberSlotListProps {
  members: AjoCircleDetail["members"];
  totalSlots: number;
}

export function MemberSlotList({ members, totalSlots }: MemberSlotListProps) {
  return (
    <Card className="p-0">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-lg font-semibold text-foreground">Member Slots</h2>
        <span className="text-sm text-foreground/50">{totalSlots} Slots Total</span>
      </div>

      <ul className="divide-y divide-border">
        {members.map((member) => (
          <li
            key={member.id}
            className={clsx(
              "flex items-center justify-between gap-4 px-5 py-4",
              member.isCurrentUser && "bg-primary-soft/60",
            )}
          >
            <div className="flex min-w-0 items-center gap-4">
              <span className="w-8 shrink-0 text-sm font-medium text-foreground/40">
                {formatSlotNumber(member.slotNumber)}
              </span>

              <div className="relative shrink-0">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-muted text-sm font-semibold text-primary">
                  {getInitials(member.displayName)}
                </div>
                {member.isCaptain ? (
                  <Crown className="absolute -right-1 -top-1 h-4 w-4 text-amber-500" />
                ) : null}
                {member.state === "debt" && member.isCurrentUser ? (
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-white">
                    <AlertCircle className="h-2.5 w-2.5" />
                  </span>
                ) : null}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-foreground">{member.displayName}</p>
                  {member.isCurrentUser ? (
                    <span className="rounded bg-primary/10 px-1.5 py-0.5 text-xs font-semibold text-primary">
                      You
                    </span>
                  ) : null}
                </div>
                {(member.state === "debt" || member.state === "grace") && (
                  <p
                    className={clsx(
                      "mt-0.5 text-sm",
                      member.state === "debt" ? "text-danger" : "text-foreground/50",
                    )}
                  >
                    {member.state === "grace" ? "Ends in 2 days" : "Payment failed"}
                  </p>
                )}
              </div>
            </div>

            <div className="shrink-0 text-right">
              <span
                className={clsx(
                  "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide",
                  getMemberStateClass(member.state),
                )}
              >
                {getMemberStateLabel(member.state)}
              </span>
              <p className="mt-1 font-mono text-xs text-foreground/50">
                {member.contributionLabel}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
