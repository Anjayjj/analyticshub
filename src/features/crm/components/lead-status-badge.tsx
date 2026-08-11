import { Badge } from "@/components/ui/badge";
import { LeadStatus } from "@prisma/client";

interface LeadStatusBadgeProps {
  status: LeadStatus;
  className?: string;
}

export function LeadStatusBadge({ status, className }: LeadStatusBadgeProps) {
  const getStatusConfig = (status: LeadStatus) => {
    switch (status) {
      case LeadStatus.NEW:
        return { label: "New", className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" };
      case LeadStatus.CONTACTED:
        return { label: "Contacted", className: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" };
      case LeadStatus.QUALIFIED:
        return { label: "Qualified", className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" };
      case LeadStatus.PROPOSAL:
        return { label: "Proposal", className: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" };
      case LeadStatus.NEGOTIATION:
        return { label: "Negotiation", className: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400" };
      case LeadStatus.WON:
        return { label: "Won", className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" };
      case LeadStatus.LOST:
        return { label: "Lost", className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" };
      case LeadStatus.ARCHIVED:
        return { label: "Archived", className: "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400" };
      default:
        return { label: status, className: "bg-muted text-muted-foreground" };
    }
  };

  const config = getStatusConfig(status);

  return (
    <Badge variant="outline" className={cn(config.className, className)}>
      {config.label}
    </Badge>
  );
}

function cn(...inputs: (string | undefined | false)[]) {
  return inputs.filter(Boolean).join(" ") || "";
}
