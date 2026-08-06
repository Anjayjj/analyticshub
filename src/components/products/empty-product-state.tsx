import { cn } from "@/lib/utils";
import { PackageOpen } from "lucide-react";
import { SearchBar } from "./search-bar";

interface EmptyProductStateProps {
  title?: string;
  description?: string;
  showSearch?: boolean;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyProductState({
  title = "No products found",
  description = "Try adjusting your filters or search terms.",
  showSearch = true,
  action,
  className,
}: EmptyProductStateProps) {
  return (
    <div
      className={cn("flex flex-col items-center justify-center gap-4 py-16 text-center", className)}
    >
      <div className="bg-muted text-muted-foreground flex h-16 w-16 items-center justify-center rounded-full">
        <PackageOpen className="h-8 w-8" />
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-muted-foreground max-w-sm text-sm">{description}</p>
      </div>
      {showSearch && (
        <div className="w-full max-w-md">
          <SearchBar />
        </div>
      )}
      {action}
    </div>
  );
}
