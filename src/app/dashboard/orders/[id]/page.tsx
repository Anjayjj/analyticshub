import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getOrderByIdAction } from "@/features/order/actions/order-actions";
import { SectionHeader } from "@/components/dashboard/section-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { OrderStatusBadge } from "@/features/order/components/order-status-badge";
import { PaymentStatusBadge } from "@/features/order/components/payment-status-badge";
import { OrderTimeline } from "@/features/order/components/order-timeline";
import { ArrowLeft, FileText } from "lucide-react";
import Link from "next/link";

interface OrderDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const { id } = await params;
  const result = await getOrderByIdAction(id);

  if (!result.success || !result.order) {
    redirect("/dashboard/orders");
  }

  const order = result.order as any;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/orders">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <SectionHeader
            title={`Order ${order.orderNumber}`}
            description={`Placed on ${new Date(order.createdAt).toLocaleDateString()}`}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <h3 className="font-heading text-base font-medium mb-4">Order Items</h3>
            <div className="space-y-4">
              {order.items.map((item: any) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{item.productTitleSnapshot}</p>
                    <p className="text-muted-foreground text-sm">
                      {item.quantity} x ${Number(item.unitPrice).toFixed(2)}
                    </p>
                    {item.versionSnapshot && (
                      <p className="text-muted-foreground text-xs">v{item.versionSnapshot}</p>
                    )}
                  </div>
                  <p className="font-medium">${item.subtotal.toFixed(2)}</p>
                </div>
              ))}
              <Separator />
              <div className="flex items-center justify-between text-lg font-semibold">
                <span>Total</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-heading text-base font-medium mb-4">Status Timeline</h3>
            <OrderTimeline histories={order.histories as any} />
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-heading text-base font-medium mb-4">Order Details</h3>
            <div className="space-y-3">
              <div>
                <p className="text-muted-foreground text-sm">Order Number</p>
                <p className="font-mono text-sm font-medium">{order.orderNumber}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Status</p>
                <OrderStatusBadge status={order.status} />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Payment Status</p>
                <PaymentStatusBadge status={order.paymentStatus} />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Customer</p>
                <p className="text-sm font-medium">{order.customerName}</p>
                <p className="text-muted-foreground text-xs">{order.customerEmail}</p>
              </div>
              {order.billingAddress && typeof order.billingAddress === "object" && (
                <div>
                  <p className="text-muted-foreground text-sm">Billing Address</p>
                  <p className="text-sm">{(order.billingAddress as any).address || String(order.billingAddress)}</p>
                </div>
              )}
              {order.notes && (
                <div>
                  <p className="text-muted-foreground text-sm">Notes</p>
                  <p className="text-sm">{order.notes}</p>
                </div>
              )}
            </div>
          </Card>

          {order.invoices && order.invoices.length > 0 && (
            <Card className="p-6">
              <h3 className="font-heading text-base font-medium mb-4">Invoice</h3>
              {order.invoices.map((invoice: any) => (
                <div key={invoice.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-sm font-medium">{invoice.invoiceNumber}</p>
                    <p className="text-muted-foreground text-xs">
                      {new Date(invoice.issuedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    <FileText className="mr-2 h-4 w-4" />
                    View
                  </Button>
                </div>
              ))}
            </Card>
          )}

          {order.paymentStatus === "FAILED" && (
            <Card className="p-6">
              <h3 className="font-heading text-base font-medium mb-2">Payment Failed</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Your payment could not be processed. Please try again.
              </p>
              <Link href={`/checkout?orderId=${order.id}`}>
                <Button className="w-full">Retry Payment</Button>
              </Link>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
