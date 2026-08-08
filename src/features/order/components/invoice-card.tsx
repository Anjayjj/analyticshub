import type { Invoice } from "@prisma/client";
import { cn } from "@/lib/utils";
import { FileText, Calendar, DollarSign } from "lucide-react";

interface InvoiceCardProps {
  invoice: Invoice;
  orderNumber?: string;
  className?: string;
}

export function InvoiceCard({ invoice, orderNumber, className }: InvoiceCardProps) {
  return (
    <div className={cn("rounded-xl border border-border bg-card p-6", className)}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-muted-foreground" />
          <h3 className="text-lg font-semibold">Invoice</h3>
        </div>
        <span className="text-xs font-medium bg-primary/10 text-primary px-2.5 py-0.5 rounded-full">
          {invoice.status}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Invoice Number</span>
          <span className="font-medium">{invoice.invoiceNumber}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Order Number</span>
          <span className="font-medium">{orderNumber || invoice.orderId}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Amount</span>
          <span className="font-medium flex items-center gap-1">
            <DollarSign className="h-3.5 w-3.5" />
            {Number(invoice.total).toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Issued Date</span>
          <span className="font-medium flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(invoice.issuedAt).toLocaleDateString()}
          </span>
        </div>
        {invoice.paidAt && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Paid Date</span>
            <span className="font-medium">{new Date(invoice.paidAt).toLocaleDateString()}</span>
          </div>
        )}
        {invoice.cancelledAt && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Cancelled Date</span>
            <span className="font-medium">{new Date(invoice.cancelledAt).toLocaleDateString()}</span>
          </div>
        )}
      </div>
    </div>
  );
}
