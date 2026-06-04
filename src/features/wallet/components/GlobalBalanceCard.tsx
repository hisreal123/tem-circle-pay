import { Shield } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { formatNgn } from "@/shared/utils/format-ngn";
import type { WalletBalances } from "../wallet.types";

interface GlobalBalanceCardProps {
  balances: WalletBalances;
}

export function GlobalBalanceCard({ balances }: GlobalBalanceCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-[#5b21b6] to-[#4c1d95] p-6 text-white shadow-lg">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-16 right-20 h-48 w-48 rounded-full bg-white/5" />

      <div className="relative flex items-start justify-between gap-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
          <Shield className="h-3.5 w-3.5" />
          Stablecoin Protected
        </span>
        <span className="text-xs font-semibold uppercase tracking-widest text-white/70">
          Global Balance
        </span>
      </div>

      <div className="relative mt-8">
        <p className="font-mono text-4xl font-bold tracking-tight">
          {formatNgn(balances.globalNgn)}
        </p>
        <p className="mt-2 text-sm text-white/80">
          ≈ USDT {balances.globalUsdt.toFixed(2)}
        </p>
      </div>

      <div className="relative mt-8 flex flex-wrap gap-3">
        <Button className="border-0 bg-white text-primary hover:bg-white/90">
          Add Money
        </Button>
        <Button
          variant="outline"
          className="border-white/40 bg-transparent text-white hover:bg-white/10"
        >
          Withdraw
        </Button>
      </div>
    </div>
  );
}
