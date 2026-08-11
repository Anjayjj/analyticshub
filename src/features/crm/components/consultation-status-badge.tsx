import { Badge } from "@/components/ui/badge";
import { ConsultationStatus } from "@prisma/client";

interface ConsultationStatusBadgeProps {
  status: ConsultationStatus;
  className?: string;
}

export function ConsultationStatusBadge({ status, className }: ConsultationStatusBadgeProps) {
  const getStatusConfig = (status: ConsultationStatus) => {
    switch (status) {
      case ConsultationStatus.REQUESTED:
        return { label: "Requested", className: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" };
      case ConsultationStatus.CONFIRMED:
        return { label: "Confirmed", className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" };
      case ConsultationStatus.RESCHEDULED:
        return { label: "Rescheduled", className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" };
      case ConsultationStatus.COMPLETED:
        return { label: "Completed", className: "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400" };
      case ConsultationStatus.CANCELLED:
        return { label: "Cancelled", className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" };
      case ConsultationStatus.NO_SHOW:
        return { label: "No Show", className: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400" };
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
