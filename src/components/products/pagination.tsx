import { cn } from "@/lib/utils";
import Link from "next/link";
import { PRODUCT_ROUTES } from "@/constants/products";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  className?: string;
}

export function Pagination({ currentPage, totalPages, className }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const getPageUrl = (page: number) => {
    const params = new URLSearchParams(window.location.search);
    params.set("page", page.toString());
    return `${PRODUCT_ROUTES.PRODUCTS}?${params.toString()}`;
  };

  return (
    <nav className={cn("flex items-center justify-center gap-1", className)}>
      {currentPage > 1 && (
        <Link
          href={getPageUrl(currentPage - 1)}
          className="hover:bg-muted inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors"
        >
          Previous
        </Link>
      )}

      {pages.map((page) => (
        <Link
          key={page}
          href={getPageUrl(page)}
          className={cn(
            "inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
            page === currentPage ? "bg-primary text-primary-foreground" : "hover:bg-muted"
          )}
        >
          {page}
        </Link>
      ))}

      {currentPage < totalPages && (
        <Link
          href={getPageUrl(currentPage + 1)}
          className="hover:bg-muted inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors"
        >
          Next
        </Link>
      )}
    </nav>
  );
}
