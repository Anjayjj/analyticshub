import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureListProps {
  features: string[];
  className?: string;
}

export function FeatureList({ features, className }: FeatureListProps) {
  if (features.length === 0) {
    return null;
  }

  return (
    <ul className={cn("space-y-2", className)}>
      {features.map((feature, index) => (
        <li key={index} className="flex items-start gap-2 text-sm">
          <Check className="text-primary mt-0.5 h-4 w-4 shrink-0" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}
