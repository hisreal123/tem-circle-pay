import { AlertCircle } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";

interface DangerZoneCardProps {
  warnings: string[];
}

export function DangerZoneCard({ warnings }: DangerZoneCardProps) {
  return (
    <Card className="border-danger/20">
      <h2 className="text-lg font-semibold text-foreground">Danger Zone</h2>

      <ul className="mt-4 space-y-3">
        {warnings.map((warning) => (
          <li key={warning} className="flex gap-2 text-sm text-foreground/70">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
            {warning}
          </li>
        ))}
      </ul>

      <Button
        variant="outline"
        className="mt-5 w-full border-danger text-danger hover:bg-danger-soft"
      >
        Request Early Exit
      </Button>
    </Card>
  );
}
