"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  LayoutDashboard,
  LogOut,
  PiggyBank,
  Rocket,
  Settings,
  Users,
  Vault,
  Wallet,
} from "lucide-react";
import { Button } from "@/shared/components/ui/Button";

type NavItem = {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  match?: string;
};

const navItems: NavItem[] = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  {
    href: "/ajo/eko-savings-squad",
    label: "AJO Savings",
    icon: PiggyBank,
    match: "/ajo",
  },
  {
    href: "/public-circle/lagos-women-thrift-club",
    label: "Public Circles",
    icon: Users,
    match: "/public-circle",
  },
  { href: "/vault", label: "Vault", icon: Vault, match: "/vault" },
  {
    href: "/circleboost/rebuild-mama-ngozi-shop",
    label: "Boost",
    icon: Rocket,
    match: "/circleboost",
  },
  { href: "/wallet", label: "Wallet", icon: Wallet, match: "/wallet" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col overflow-hidden border-r border-border bg-surface">
      <div className="px-6 py-6">
        <p className="text-xl font-bold text-primary">CirclePay</p>
        <p className="text-sm text-foreground/50">Fintech Solutions</p>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const matchPath = item.match ?? item.href;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(matchPath);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex w-full items-center gap-3 rounded-xl border-l-4 px-3 py-2.5 text-sm font-medium transition",
                active
                  ? "border-primary bg-primary-soft text-primary"
                  : "border-transparent text-foreground/70 hover:bg-surface-muted hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-2 px-4 pb-4">
        <Button className="w-full">Upgrade Plan</Button>
        {/* <Link */}
        {/*   href="/settings" */}
        {/*   className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-foreground/70 hover:bg-surface-muted" */}
        {/* > */}
        {/*   <Settings className="h-4 w-4" /> */}
        {/*   Settings */}
        {/* </Link> */}
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-foreground/70 hover:bg-surface-muted"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}
