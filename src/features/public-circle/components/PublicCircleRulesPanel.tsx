"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";

interface PublicCircleRulesPanelProps {
  rules: string[];
  open: boolean;
  onClose: () => void;
}

export function PublicCircleRulesPanel({ rules, open, onClose }: PublicCircleRulesPanelProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <Card className="relative w-full max-w-lg">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1 text-foreground/50 hover:bg-surface-muted"
          aria-label="Close rules"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 className="text-lg font-semibold text-foreground">Circle Rules</h2>
        <ul className="mt-4 space-y-3">
          {rules.map((rule) => (
            <li key={rule} className="text-sm leading-relaxed text-foreground/70">
              {rule}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
