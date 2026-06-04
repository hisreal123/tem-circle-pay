"use client";

import { useDashboardContext } from "../context/DashboardProvider";
import { DashboardGreeting } from "./DashboardGreeting";
import { QuickActionsRow } from "./QuickActionsRow";
import { RecentActivityFeed } from "./RecentActivityFeed";
import { RestrictionBanner } from "./RestrictionBanner";
import { SavingsProductsSection } from "./SavingsProductsSection";
import { TrustScoreCard } from "./TrustScoreCard";
import { WalletBalanceCard } from "./WalletBalanceCard";

export function DashboardHome() {
  const { data, loading } = useDashboardContext();

  if (loading || !data) {
    return (
      <div className="flex flex-1 items-center justify-center p-8 text-foreground/50">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="flex min-h-0 w-full flex-1">
      <div className="min-w-0 flex-1 space-y-6">
          {data.restriction ? <RestrictionBanner restriction={data.restriction} /> : null}

          <DashboardGreeting greeting={data.greeting} firstName={data.user.firstName} />

          <div className="grid gap-4 md:grid-cols-2">
            <TrustScoreCard trust={data.trust} />
            <WalletBalanceCard wallet={data.wallet} />
          </div>

          <QuickActionsRow actions={data.quickActions} />
          <SavingsProductsSection products={data.products} />
      </div>

      <aside className="hidden w-[320px] shrink-0 border-l border-border xl:block">
        <RecentActivityFeed items={data.activities} />
      </aside>
    </div>
  );
}
