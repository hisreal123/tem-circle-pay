import Link from "next/link";
import {
  Lock,
  PiggyBank,
  Rocket,
  Users,
} from "lucide-react";
import clsx from "clsx";
import { Card } from "@/shared/components/ui/Card";
import { Badge } from "@/shared/components/ui/Badge";
import { ProgressBar } from "@/shared/components/ui/ProgressBar";
import { formatNgnCompact } from "@/shared/utils/format-ngn";
import type { ProductCardData } from "../dashboard.types";

interface ProductCardProps {
  product: ProductCardData;
}

const productBorderClass: Record<ProductCardData["variant"], string> = {
  ajo: "product-ajo",
  group: "product-public-circle",
  vault: "product-vault",
  boost: "product-circleboost",
};

const iconStyles: Record<ProductCardData["variant"], string> = {
  ajo: "bg-[var(--product-ajo-light)] text-[var(--product-ajo)]",
  group: "bg-[var(--product-circleboost-light)] text-[var(--product-circleboost)]",
  vault: "bg-[var(--product-vault-light)] text-[var(--product-vault)]",
  boost: "bg-[var(--product-public-circle-light)] text-[var(--product-public-circle)]",
};

function ProductIcon({ variant }: { variant: ProductCardData["variant"] }) {
  const className = clsx("flex h-10 w-10 items-center justify-center rounded-xl", iconStyles[variant]);

  if (variant === "ajo") return <div className={className}><PiggyBank className="h-5 w-5" /></div>;
  if (variant === "group") return <div className={className}><Users className="h-5 w-5" /></div>;
  if (variant === "vault") return <div className={className}><Lock className="h-5 w-5" /></div>;
  return <div className={className}><Rocket className="h-5 w-5" /></div>;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={product.href}>
      <Card className={clsx("product-card h-full transition hover:shadow-md", productBorderClass[product.variant])}>
        <div className="flex items-start justify-between gap-3">
          <ProductIcon variant={product.variant} />
          {product.secured ? <Badge variant="warning">Secured</Badge> : null}
          {product.apy ? <Badge variant="success">{product.apy}</Badge> : null}
        </div>

        <h3 className="mt-4 font-semibold text-foreground">{product.title}</h3>
        <p className="mt-1 text-sm text-foreground/60">{product.description}</p>

        {product.variant === "ajo" && product.memberCount ? (
          <div className="mt-4 flex items-center gap-2">
            <div className="flex -space-x-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-surface bg-primary-soft text-xs font-semibold text-primary"
                >
                  {index + 1}
                </div>
              ))}
            </div>
            <span className="text-xs font-medium text-foreground/50">
              +{product.memberCount} members
            </span>
          </div>
        ) : null}

        {product.savedAmountNgn ? (
          <p className="mt-4 text-sm font-semibold text-foreground">
            {formatNgnCompact(product.savedAmountNgn)} saved
          </p>
        ) : null}

        {product.targetAmountNgn ? (
          <p className="mt-4 text-sm font-semibold text-foreground">
            {formatNgnCompact(product.targetAmountNgn)} target
          </p>
        ) : null}

        {product.fundedPercent !== undefined ? (
          <div className="mt-4">
            <ProgressBar
              value={product.fundedPercent}
              showPercentage
              barClassName="bg-primary"
            />
            <p className="mt-1 text-xs text-foreground/50">{product.fundedPercent}% funded</p>
          </div>
        ) : null}
      </Card>
    </Link>
  );
}
