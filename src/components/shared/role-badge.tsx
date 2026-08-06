"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ROLE_HIERARCHY } from "@/constants";

interface RoleBadgeProps {
  role: {
    name: string;
    description?: string | null;
  };
  className?: string;
}

export function RoleBadge({ role, className }: RoleBadgeProps) {
  const roleLevel = ROLE_HIERARCHY[role.name] || 0;

  const badgeVariant =
    roleLevel >= 5
      ? "destructive"
      : roleLevel >= 4
        ? "default"
        : roleLevel >= 3
          ? "secondary"
          : "outline";

  return (
    <Badge variant={badgeVariant} className={cn("font-medium", className)}>
      {role.name.replace(/_/g, " ")}
    </Badge>
  );
}
