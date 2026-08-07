import Link from "next/link";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  category: {
    name: string;
    slug: string;
    description?: string | null;
    icon?: string | null;
  };
  className?: string;
}

export function CategoryCard({ category, className }: CategoryCardProps) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className={cn(
        "group border-border bg-card hover:border-primary/50 relative overflow-hidden rounded-2xl border p-6 transition-all hover:shadow-lg",
        className
      )}
    >
      <div className="flex items-center gap-4">
        {category.icon && (
          <div className="bg-primary/10 text-primary flex h-12 w-12 items-center justify-center rounded-xl text-2xl">
            {category.icon}
          </div>
        )}
        <div>
          <h3 className="group-hover:text-primary font-semibold transition-colors">
            {category.name}
          </h3>
          {category.description && (
            <p className="text-muted-foreground line-clamp-1 text-sm">{category.description}</p>
          )}
        </div>
      </div>
    </Link>
  );
}
