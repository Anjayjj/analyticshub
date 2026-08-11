import { Badge } from "@/components/ui/badge";

interface LeadScoreBadgeProps {
  score: number;
  category: string;
  className?: string;
}

export function LeadScoreBadge({ score, category, className }: LeadScoreBadgeProps) {
  const getCategoryConfig = (category: string) => {
    switch (category) {
      case "QUALIFIED":
        return { label: "Qualified", className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" };
      case "HOT":
        return { label: "Hot", className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" };
      case "WARM":
        return { label: "Warm", className: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" };
      case "COLD":
      default:
        return { label: "Cold", className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" };
    }
  };

  const config = getCategoryConfig(category);

  return (
    <Badge variant="outline" className={cn(config.className, className)}>
      {score} - {config.label}
    </Badge>
  );
}

function cn(...inputs: (string | undefined | false)[]) {
  return inputs.filter(Boolean).join(" ") || "";
}
