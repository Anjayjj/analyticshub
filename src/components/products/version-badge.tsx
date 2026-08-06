import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface VersionBadgeProps {
  version: string;
  className?: string;
}

export function VersionBadge({ version, className }: VersionBadgeProps) {
  return (
    <Badge variant="outline" className={cn("font-mono text-xs", className)}>
      v{version}
    </Badge>
  );
}
