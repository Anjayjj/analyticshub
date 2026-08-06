import { cn } from "@/lib/utils";
import { ProductCard } from "./product-card";
import { ProductCardData } from "@/types/products";

interface ProductGridProps {
  products: ProductCardData[];
  className?: string;
  columns?: 1 | 2 | 3 | 4 | 5 | 6;
}

export function ProductGrid({ products, className, columns = 3 }: ProductGridProps) {
  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    5: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5",
    6: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6",
  };

  if (products.length === 0) {
    return null;
  }

  return (
    <div className={cn("grid gap-6", gridCols[columns], className)}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
