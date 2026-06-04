import { Card } from "@/shared/components/ui/Card";
import type { WalletTransaction } from "../wallet.types";
import { TransactionRow } from "./TransactionRow";

interface RecentTransactionsCardProps {
  transactions: WalletTransaction[];
}

export function RecentTransactionsCard({ transactions }: RecentTransactionsCardProps) {
  return (
    <Card className="flex flex-col">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-foreground">Recent Transactions</h2>
        <button
          type="button"
          className="text-sm font-medium text-primary hover:text-primary-hover"
        >
          View All
        </button>
      </div>

      <div className="mt-4 space-y-1">
        {transactions.map((transaction) => (
          <TransactionRow key={transaction.id} transaction={transaction} />
        ))}
      </div>
    </Card>
  );
}
