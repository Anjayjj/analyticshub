"use client";

import { ORDER_STATUS } from "@/features/order/constants/order";
import { cn } from "@/lib/utils";

interface OrderTimelineProps {
  histories: Array<{ id: string; status: string; notes: string | null; createdAt: Date }>;
  className?: string;
}

export function OrderTimeline({ histories, className }: OrderTimelineProps) {
  if (!histories || histories.length === 0) {
    return (
      <div className={cn("text-muted-foreground text-sm", className)}>
        No status history available.
      </div>
    );
  }

  return (
    <div className={cn("space-y-0", className)}>
      {histories.map((history, index) => {
        const isLast = index === histories.length - 1;

        return (
          <div key={history.id} className="relative flex gap-4 pb-6">
            {!isLast && (
              <div className="border-border absolute left-[7px] top-4 h-full w-px border-l" />
            )}
            <div
              className={
                "relative z-10 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 " +
                (history.status === ORDER_STATUS.PAID
                  ? "border-green-500 bg-green-500"
                  : history.status === ORDER_STATUS.PAYMENT_FAILED
                    ? "border-red-500 bg-red-500"
                    : "border-primary bg-background")
              }
            />
            <div className="flex flex-1 flex-col gap-0.5">
              <span className="text-sm font-medium">{formatStatus(history.status)}</span>
              {history.notes && (
                <span className="text-muted-foreground text-xs">{history.notes}</span>
              )}
              <span className="text-muted-foreground text-xs">
                {new Date(history.createdAt).toLocaleString()}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function formatStatus(status: string): string {
  return status
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}
