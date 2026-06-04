"use client";

import { useEffect, useState } from "react";
import type { DashboardData } from "../dashboard.types";

const mockDashboard: DashboardData = {
  user: {
    firstName: "Emeka",
    fullName: "Emeka Anyanwu",
    tier: 3,
  },
  greeting: "Good morning",
  restriction: {
    message:
      "Your account is restricted — tap to resolve and provide updated KYC documentation.",
    href: "/kyc",
  },
  trust: {
    score: 720,
    maxScore: 1000,
    tier: 3,
    tierLabel: "Trusted — Tier 3",
    nextTier: 4,
    progressPercent: 72,
  },
  wallet: {
    balanceNgn: 1_250_500,
    balanceUsdt: 750,
  },
  quickActions: [
    { id: "add-money", label: "Add Money", variant: "primary" },
    { id: "send", label: "Send", variant: "success" },
    { id: "withdraw", label: "Withdraw", variant: "outline" },
    { id: "history", label: "History", variant: "outline" },
  ],
  products: [
    {
      id: "ajo",
      title: "AJO Savings",
      description: "Rotational contribution with friends",
      href: "/ajo/eko-savings-squad",
      variant: "ajo",
      memberCount: 4,
    },
    {
      id: "group",
      title: "Group Savings",
      description: "Public goals & community funds",
      href: "/public-circle/lagos-women-thrift-club",
      variant: "group",
      apy: "12% APY",
      savedAmountNgn: 450_000,
    },
    {
      id: "vault",
      title: "Individual Vault",
      description: "Locked savings for major goals",
      href: "/vault",
      variant: "vault",
      targetAmountNgn: 2_100_000,
      secured: true,
    },
    {
      id: "boost",
      title: "Crowdfunding Boost",
      description: "Raise funds for business or personal needs",
      href: "/circleboost/rebuild-mama-ngozi-shop",
      variant: "boost",
      fundedPercent: 65,
    },
  ],
  activities: [
    {
      id: "1",
      title: "Netflix Subscription",
      timestamp: "Today, 10:30 AM",
      amountNgn: -4_400,
      type: "debit",
      category: "subscription",
    },
    {
      id: "2",
      title: "Transfer from Tunde",
      timestamp: "Yesterday, 4:15 PM",
      amountNgn: 120_000,
      type: "credit",
      category: "transfer",
    },
    {
      id: "3",
      title: "Electricity Bill",
      timestamp: "Oct 24, 2023",
      amountNgn: -15_000,
      type: "debit",
      category: "bill",
    },
    {
      id: "4",
      title: "AJO Contribution",
      timestamp: "Oct 22, 2023",
      amountNgn: -50_000,
      type: "debit",
      category: "ajo",
    },
    {
      id: "5",
      title: "Wallet Top-up",
      timestamp: "Oct 20, 2023",
      amountNgn: 25_000,
      type: "credit",
      category: "topup",
    },
  ],
};

export function useDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(mockDashboard);
      setLoading(false);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  return { data, loading };
}
