import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

interface CategoryBadgeProps {
  category: {
    id: string;
    name: string;
    slug: string;
  };
  className?: string;
  onClick?: () => void;
}

export function CategoryBadge({ category, className, onClick }: CategoryBadgeProps) {
  const content = (
    <Badge
      variant="secondary"
      className={cn("hover:bg-secondary/80 cursor-pointer font-medium", className)}
      onClick={onClick}
    >
      {category.name}
    </Badge>
  );

  if (onClick) {
    return content;
  }

  return (
    <Link href={`/category/${category.slug}`} onClick={onClick}>
      {content}
    </Link>
  );
}
