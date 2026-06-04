import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import type { DashboardWallet } from "../dashboard.types";

interface WalletBalanceCardProps {
  wallet: DashboardWallet;
}

export function WalletBalanceCard({ wallet }: WalletBalanceCardProps) {
  return (
    <Card className="h-full">
      <p className="text-body-sm text-secondary">Total Wallet Balance</p>
      <p className="amount-xl mt-2 text-brand">{formatNgn(wallet.balanceNgn)}</p>
      <p className="mt-2 text-body-sm font-medium text-accent">
        ≈ {wallet.balanceUsdt.toFixed(2)} USDT
      </p>
    </Card>
  );
}
