"use client";

import { useWallet } from "../hooks/useWallet";
import { AddMoneyCard } from "./AddMoneyCard";
import { BalanceSummaryCards } from "./BalanceSummaryCards";
import { ConversionHistoryCard } from "./ConversionHistoryCard";
import { GlobalBalanceCard } from "./GlobalBalanceCard";
import { RecentTransactionsCard } from "./RecentTransactionsCard";
import { WalletPageHeader } from "./WalletPageHeader";
import { WithdrawCard } from "./WithdrawCard";
import { YieldPromoCard } from "./YieldPromoCard";

export function WalletPage() {
  const { data, loading, error } = useWallet();

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center p-8 text-foreground/50">
        Loading wallet...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex flex-1 items-center justify-center p-8 text-danger">
        {error ?? "Unable to load wallet"}
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      <WalletPageHeader />

      <div className="grid gap-4 xl:grid-cols-[1fr_280px]">
        <GlobalBalanceCard balances={data.balances} />
        <BalanceSummaryCards balances={data.balances} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AddMoneyCard
          defaultAmountNgn={data.defaultFundAmountNgn}
          exchangeRate={data.exchangeRate}
          bankTransfer={data.bankTransfer}
        />
        <WithdrawCard restriction={data.withdrawRestriction} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <RecentTransactionsCard transactions={data.transactions} />
        <div className="space-y-6">
          <ConversionHistoryCard entries={data.conversionHistory} />
          <YieldPromoCard
            title={data.yieldPromo.title}
            description={data.yieldPromo.description}
          />
        </div>
      </div>
    </div>
  );
}
