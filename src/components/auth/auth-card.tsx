import { cn } from "@/lib/utils";

interface AuthCardProps {
  children: React.ReactNode;
  className?: string;
}

export function AuthCard({ children, className }: AuthCardProps) {
  return (
    <div
      className={cn(
        "border-border bg-card w-full max-w-md rounded-2xl border p-8 shadow-sm",
        className
      )}
    >
      {children}
    </div>
  );
}
