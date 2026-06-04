import clsx from "clsx";
import { Badge } from "@/shared/components/ui/Badge";
import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import { formatJoinedDate } from "../utils/public-circle-format";
import type { PublicCircleMember } from "../public-circle.types";

interface MemberContributionsTableProps {
  members: PublicCircleMember[];
  memberCount: number;
}

const statusConfig = {
  pending: { label: "Pending", variant: "primary" as const },
  active: { label: "Active", variant: "success" as const },
  evicted: { label: "Evicted", variant: "danger" as const },
};

export function MemberContributionsTable({
  members,
  memberCount,
}: MemberContributionsTableProps) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-lg font-semibold text-foreground">Member Contributions</h2>
        <button
          type="button"
          className="text-sm font-medium text-primary hover:text-primary-hover"
        >
          View All &gt;
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-muted/60 text-xs uppercase tracking-wide text-foreground/50">
              <th className="px-5 py-3 font-semibold">Rank</th>
              <th className="px-5 py-3 font-semibold">Member</th>
              <th className="px-5 py-3 font-semibold">Balance</th>
              <th className="px-5 py-3 font-semibold">Consistency</th>
              <th className="px-5 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => {
              const status = statusConfig[member.status];
              const consistencyColor =
                member.consistencyPercent >= 80
                  ? "bg-success"
                  : member.consistencyPercent >= 50
                    ? "bg-amber-500"
                    : "bg-danger";

              return (
                <tr
                  key={member.id}
                  className={clsx(
                    "border-b border-border last:border-0",
                    member.isCurrentUser && "border-l-4 border-l-primary bg-primary-soft/40",
                  )}
                >
                  <td className="px-5 py-4 font-mono font-semibold text-foreground/70">
                    {member.rank}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={clsx(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                          member.avatarColor,
                        )}
                      >
                        {member.initials}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {member.displayName}
                          {member.isCurrentUser ? (
                            <span className="ml-1 text-xs font-normal text-foreground/50">
                              (You)
                            </span>
                          ) : null}
                        </p>
                        <p className="text-xs text-foreground/50">
                          Joined {formatJoinedDate(member.joinedDate)}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 font-mono font-semibold text-foreground">
                    {formatNgn(member.balanceNgn)}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-surface-muted">
                        <div
                          className={clsx("h-full rounded-full", consistencyColor)}
                          style={{ width: `${member.consistencyPercent}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs font-medium text-foreground/70">
                        {member.consistencyPercent}%
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="border-t border-border px-5 py-3 text-xs text-foreground/50">
        Showing {members.length} of {memberCount} members
      </div>
    </Card>
  );
}
