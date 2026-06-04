"use client";

import { useState } from "react";
import { ArrowDownToLine, Copy, Check } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { formatNgn } from "@/shared/utils/format-ngn";
import type { BankTransferDetails, ExchangeRate } from "../wallet.types";

interface AddMoneyCardProps {
  defaultAmountNgn: number;
  exchangeRate: ExchangeRate;
  bankTransfer: BankTransferDetails;
}

export function AddMoneyCard({
  defaultAmountNgn,
  exchangeRate,
  bankTransfer,
}: AddMoneyCardProps) {
  const [amount, setAmount] = useState(defaultAmountNgn);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(bankTransfer.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card>
      <div className="flex items-center gap-2">
        <ArrowDownToLine className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Add Money</h2>
      </div>

      <label className="mt-5 block text-sm font-medium text-foreground/70">
        Amount to Fund
        <div className="relative mt-2">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-foreground/50">
            ₦
          </span>
          <input
            type="text"
            value={amount.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
            onChange={(e) => {
              const parsed = Number(e.target.value.replace(/[^\d.]/g, ""));
              if (!Number.isNaN(parsed)) setAmount(parsed);
            }}
            className="w-full rounded-xl border border-border bg-surface-muted py-3 pl-8 pr-4 font-mono text-sm font-semibold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </label>

      <p className="mt-3 text-xs text-foreground/50">
        1 USDT = ₦{exchangeRate.usdtToNgn.toLocaleString("en-NG", { minimumFractionDigits: 2 })}{" "}
        (valid for {exchangeRate.validMinutes} min)
      </p>

      <div className="mt-5 rounded-xl border border-primary/20 bg-primary-soft/50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          Direct Bank Transfer
        </p>
        <div className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between gap-3">
            <span className="text-foreground/50">Bank</span>
            <span className="font-medium text-foreground">{bankTransfer.bankName}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-foreground/50">Account Number</span>
            <span className="font-mono font-medium text-foreground">
              {bankTransfer.accountNumber}
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-foreground/50">Account Name</span>
            <span className="text-right font-medium text-foreground">
              {bankTransfer.accountName}
            </span>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="mt-4 w-full"
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy Account Number
            </>
          )}
        </Button>
      </div>

      <p className="mt-4 text-xs text-foreground/50">
        Transfer exactly {formatNgn(amount)} to fund your wallet. Funds reflect within 15 minutes.
      </p>
    </Card>
  );
}
