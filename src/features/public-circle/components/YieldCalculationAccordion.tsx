"use client";

import { useState } from "react";
import { BarChart3, ChevronDown } from "lucide-react";
import clsx from "clsx";
import { Card } from "@/shared/components/ui/Card";

interface YieldCalculationAccordionProps {
  summary: string;
}

export function YieldCalculationAccordion({ summary }: YieldCalculationAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <Card className="overflow-hidden p-0">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between px-5 py-4 text-left transition hover:bg-surface-muted"
      >
        <span className="inline-flex items-center gap-2 font-semibold text-foreground">
          <BarChart3 className="h-4 w-4 text-primary" />
          How your yield is calculated
        </span>
        <ChevronDown
          className={clsx(
            "h-4 w-4 text-foreground/50 transition",
            open && "rotate-180",
          )}
        />
      </button>
      {open ? (
        <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-foreground/70">
          {summary}
        </div>
      ) : null}
    </Card>
  );
}
