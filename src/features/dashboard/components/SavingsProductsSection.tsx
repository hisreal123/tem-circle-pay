import Link from "next/link";
import type { ProductCardData } from "../dashboard.types";
import { ProductCard } from "./ProductCard";

interface SavingsProductsSectionProps {
  products: ProductCardData[];
}

export function SavingsProductsSection({ products }: SavingsProductsSectionProps) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">My Savings & Investments</h2>
        <Link href="/wallet" className="text-sm font-medium text-primary hover:underline">
          View all products
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
