import { Badge } from "@/components/ui/badge";

interface LicenseStatusBadgeProps {
  status: string;
}

export function LicenseStatusBadge({ status }: LicenseStatusBadgeProps) {
  const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    ACTIVE: "default",
    EXPIRED: "secondary",
    REVOKED: "destructive",
    SUSPENDED: "outline",
  };

  const labels: Record<string, string> = {
    ACTIVE: "Active",
    EXPIRED: "Expired",
    REVOKED: "Revoked",
    SUSPENDED: "Suspended",
  };

  return (
    <Badge variant={variants[status] || "outline"}>
      {labels[status] || status}
    </Badge>
  );
}
