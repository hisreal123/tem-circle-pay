export interface DashboardUser {
  firstName: string;
  fullName: string;
  tier: number;
}

export interface DashboardRestriction {
  message: string;
  href: string;
}

export interface DashboardTrust {
  score: number;
  maxScore: number;
  tier: number;
  tierLabel: string;
  nextTier: number;
  progressPercent: number;
}

export interface DashboardWallet {
  balanceNgn: number;
  balanceUsdt: number;
}

export interface QuickAction {
  id: string;
  label: string;
  variant: "primary" | "success" | "outline";
}

export type ProductVariant = "ajo" | "group" | "vault" | "boost";

export interface ProductCardData {
  id: string;
  title: string;
  description: string;
  href: string;
  variant: ProductVariant;
  memberCount?: number;
  apy?: string;
  savedAmountNgn?: number;
  targetAmountNgn?: number;
  fundedPercent?: number;
  secured?: boolean;
}

export interface ActivityItem {
  id: string;
  title: string;
  timestamp: string;
  amountNgn: number;
  type: "debit" | "credit";
  category: "subscription" | "transfer" | "bill" | "ajo" | "topup";
}

export interface DashboardData {
  user: DashboardUser;
  greeting: string;
  restriction: DashboardRestriction | null;
  trust: DashboardTrust;
  wallet: DashboardWallet;
  quickActions: QuickAction[];
  products: ProductCardData[];
  activities: ActivityItem[];
}
