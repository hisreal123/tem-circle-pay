import {
  Clock3,
  CreditCard,
  Plus,
  Send,
} from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import type { QuickAction } from "../dashboard.types";

const iconMap = {
  "add-money": Plus,
  send: Send,
  withdraw: CreditCard,
  history: Clock3,
} as const;

interface QuickActionsRowProps {
  actions: QuickAction[];
}

export function QuickActionsRow({ actions }: QuickActionsRowProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {actions.map((action) => {
        const Icon = iconMap[action.id as keyof typeof iconMap] ?? Plus;
        const variant =
          action.variant === "success"
            ? "success"
            : action.variant === "outline"
              ? "outline"
              : "primary";

        return (
          <Button key={action.id} variant={variant} size="lg" className="w-full">
            <Icon className="h-4 w-4" />
            {action.label}
          </Button>
        );
      })}
    </div>
  );
}
