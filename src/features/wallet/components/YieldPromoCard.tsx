import { Button } from "@/shared/components/ui/Button";

interface YieldPromoCardProps {
  title: string;
  description: string;
}

export function YieldPromoCard({ title, description }: YieldPromoCardProps) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-primary via-[#5b21b6] to-[#4c1d95] p-6 text-white shadow-lg">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-2 text-sm text-white/80">{description}</p>
      <Button className="mt-5 border-0 bg-white text-primary hover:bg-white/90">
        Start Staking
      </Button>
    </div>
  );
}
