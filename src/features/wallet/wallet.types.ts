export interface WalletBalances {
  globalNgn: number;
  globalUsdt: number;
  lockedInCirclesNgn: number;
  inVaultsNgn: number;
  pendingPayoutsNgn: number;
}

export interface BankTransferDetails {
  bankName: string;
  accountNumber: string;
  accountName: string;
}

export interface ExchangeRate {
  usdtToNgn: number;
  validMinutes: number;
}

export interface WithdrawRestriction {
  disabled: boolean;
  message: string;
}

export type TransactionType = "credit" | "debit";
export type TransactionCategory =
  | "conversion"
  | "ajo"
  | "circleboost"
  | "referral"
  | "bills"
  | "internal";

export interface WalletTransaction {
  id: string;
  title: string;
  timestamp: string;
  amountNgn: number;
  type: TransactionType;
  category: TransactionCategory;
  statusLabel: string;
}

export interface ConversionRateEntry {
  id: string;
  label: string;
  rate: number;
  trend: "up" | "down";
}

export interface WalletData {
  balances: WalletBalances;
  defaultFundAmountNgn: number;
  exchangeRate: ExchangeRate;
  bankTransfer: BankTransferDetails;
  withdrawRestriction: WithdrawRestriction;
  transactions: WalletTransaction[];
  conversionHistory: ConversionRateEntry[];
  yieldPromo: {
    title: string;
    description: string;
    apyPercent: number;
  };
}
