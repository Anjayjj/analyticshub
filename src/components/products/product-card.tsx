import Image from "next/image";
import Link from "next/link";
import { ProductCardData } from "@/types/products";
import { PRODUCT_ROUTES } from "@/constants/products";
import { Badge } from "@/components/ui/badge";
import { CategoryBadge } from "./category-badge";
import { PriceTag } from "./price-tag";
import { VersionBadge } from "./version-badge";

interface ProductCardProps {
  product: ProductCardData;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Link
      href={`${PRODUCT_ROUTES.PRODUCT}/${product.slug}`}
      className={`group border-border bg-card hover:border-primary/50 block overflow-hidden rounded-xl border transition-colors ${className || ""}`}
    >
      <div className="bg-muted relative aspect-[4/3] overflow-hidden">
        {product.thumbnail ? (
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="text-muted-foreground flex h-full items-center justify-center">
            <span className="text-sm">No image</span>
          </div>
        )}
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          {product.category && <CategoryBadge category={product.category} />}
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div>
          <h3 className="group-hover:text-primary line-clamp-2 text-lg leading-tight font-semibold transition-colors">
            {product.title}
          </h3>
          {product.shortDescription && (
            <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">
              {product.shortDescription}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-1">
          {product.tags.slice(0, 3).map((tag) => (
            <Badge key={tag.id} variant="secondary" className="text-xs">
              {tag.name}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2">
          <PriceTag
            price={product.price}
            comparePrice={product.comparePrice}
            currency={product.currency}
          />
          <VersionBadge version={product.version} />
        </div>
      </div>
    </Link>
  );
}
