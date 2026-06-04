import type { WalletData } from "../wallet.types";

export const mockWalletData: WalletData = {
  balances: {
    globalNgn: 1_240_500,
    globalUsdt: 812.4,
    lockedInCirclesNgn: 450_000,
    inVaultsNgn: 250_500,
    pendingPayoutsNgn: 140_000,
  },
  defaultFundAmountNgn: 150_000,
  exchangeRate: {
    usdtToNgn: 1528.4,
    validMinutes: 60,
  },
  bankTransfer: {
    bankName: "GTBank",
    accountNumber: "0123456789",
    accountName: "CirclePay Collections",
  },
  withdrawRestriction: {
    disabled: true,
    message:
      "You have an unresolved obligation from a recent Circle contribution. Please settle your dues to reactivate withdrawals.",
  },
  transactions: [
    {
      id: "t1",
      title: "Stablecoin Conversion",
      timestamp: "24 Oct, 2:15 PM",
      amountNgn: 250_000,
      type: "credit",
      category: "conversion",
      statusLabel: "Success",
    },
    {
      id: "t2",
      title: "AJO Contribution",
      timestamp: "22 Oct, 9:00 AM",
      amountNgn: -50_000,
      type: "debit",
      category: "ajo",
      statusLabel: "Debit",
    },
    {
      id: "t3",
      title: "CircleBoost Contribution",
      timestamp: "15 Oct, 4:30 PM",
      amountNgn: -20_000,
      type: "debit",
      category: "circleboost",
      statusLabel: "Internal",
    },
    {
      id: "t4",
      title: "Referral Bonus",
      timestamp: "12 Oct, 11:20 AM",
      amountNgn: 15_000,
      type: "credit",
      category: "referral",
      statusLabel: "Reward",
    },
    {
      id: "t5",
      title: "Airtime Purchase",
      timestamp: "10 Oct, 6:45 PM",
      amountNgn: -4_400,
      type: "debit",
      category: "bills",
      statusLabel: "Bills",
    },
  ],
  conversionHistory: [
    { id: "r1", label: "Today", rate: 1528.4, trend: "up" },
    { id: "r2", label: "Yesterday", rate: 1521.9, trend: "down" },
    { id: "r3", label: "3 days ago", rate: 1535.2, trend: "up" },
  ],
  yieldPromo: {
    title: "Maximize Your Yield",
    description: "Stake your USDT for 30 days and earn up to 14.5% APY in Circle Rewards.",
    apyPercent: 14.5,
  },
};
