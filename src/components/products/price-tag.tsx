import { cn } from "@/lib/utils";

interface PriceTagProps {
  price: number;
  comparePrice?: number | null;
  currency?: string;
  className?: string;
}

export function PriceTag({ price, comparePrice, currency = "USD", className }: PriceTagProps) {
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const hasDiscount = comparePrice && comparePrice > price;
  const discountPercentage = hasDiscount
    ? Math.round(((comparePrice - price) / comparePrice) * 100)
    : 0;

  return (
    <div className={cn("flex flex-col", className)}>
      <div className="flex items-baseline gap-2">
        <span className="text-foreground text-lg font-bold">{formatPrice(price)}</span>
        {hasDiscount && (
          <span className="text-muted-foreground text-sm line-through">
            {formatPrice(comparePrice)}
          </span>
        )}
      </div>
      {hasDiscount && (
        <span className="text-xs font-medium text-green-600 dark:text-green-400">
          Save {discountPercentage}%
        </span>
      )}
    </div>
  );
}
