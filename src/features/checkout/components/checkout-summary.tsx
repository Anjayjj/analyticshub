import Image from "next/image";
import type { CheckoutSummary as CheckoutSummaryType } from "@/features/checkout/types/checkout";

interface CheckoutSummaryProps {
  summary: CheckoutSummaryType;
  className?: string;
}

export function CheckoutSummary({ summary, className }: CheckoutSummaryProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="font-heading text-base font-medium">Order Summary</h3>

      <div className="space-y-3">
        {summary.items.map((item) => (
          <div key={item.id} className="flex gap-3">
            <div className="bg-muted relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
              {item.thumbnail ? (
                <Image src={item.thumbnail} alt={item.title} fill className="object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <span className="text-muted-foreground text-xs">No img</span>
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <p className="line-clamp-1 text-sm font-medium">{item.title}</p>
                <p className="text-muted-foreground text-xs">
                  {item.quantity} x ${item.unitPrice.toFixed(2)}
                </p>
              </div>
              <p className="text-sm font-medium">${item.subtotal.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>

      <Separator />

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-medium">${summary.totals.subtotal.toFixed(2)}</span>
        </div>
        {summary.totals.discount > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Discount</span>
            <span className="font-medium text-green-600">-${summary.totals.discount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Tax</span>
          <span className="font-medium">${summary.totals.tax.toFixed(2)}</span>
        </div>
        <Separator />
        <div className="flex items-center justify-between text-base font-semibold">
          <span>Total</span>
          <span>${summary.totals.total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: (string | undefined | false)[]) {
  return inputs.filter(Boolean).join(" ") || "";
}

function Separator({ className }: { className?: string }) {
  return (
    <div
      className={cn("border-border bg-border shrink-0", className)}
      role="separator"
      aria-orientation="horizontal"
      style={{ height: 1 }}
    />
  );
}
