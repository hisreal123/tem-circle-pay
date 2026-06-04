import Link from "next/link";
import { ChevronRight, ShieldAlert } from "lucide-react";
import type { DashboardRestriction } from "../dashboard.types";

interface RestrictionBannerProps {
  restriction: DashboardRestriction;
}

export function RestrictionBanner({ restriction }: RestrictionBannerProps) {
  return (
    <Link href={restriction.href} className="block">
      <div className="restriction-banner flex items-center justify-between gap-3 transition hover:opacity-90">
        <div className="flex items-center gap-3">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          <span>{restriction.message}</span>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0" />
      </div>
    </Link>
  );
}
