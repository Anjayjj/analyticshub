import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { prisma } from "@/config/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, FileText, CreditCard, User, Package } from "lucide-react";
import { OrderStatusBadge } from "@/features/order/components/order-status-badge";
import { PaymentStatusBadge } from "@/features/order/components/payment-status-badge";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect(ROUTES.LOGIN);
  }

  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      user: { select: { id: true, name: true, email: true } },
      items: { include: { product: { select: { id: true, title: true, slug: true } } } },
      payments: { orderBy: { createdAt: "desc" } },
      invoices: true,
      licenses: true,
      entitlements: true,
      histories: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!order) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/orders">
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
              {order.items.map((item) => (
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
            <div className="space-y-4">
              {order.histories.map((history, index) => (
                <div key={history.id} className="flex gap-4">
                  <div className="relative">
                    <div
                      className={`h-3 w-3 rounded-full border-2 ${
                        index === 0 ? "border-primary bg-primary" : "border-muted bg-background"
                      }`}
                    />
                    {index < order.histories.length - 1 && (
                      <div className="border-border absolute top-3 left-1/2 h-full w-px -translate-x-1/2 border-l" />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="text-sm font-medium">{history.status.replace(/_/g, " ")}</p>
                    {history.notes && (
                      <p className="text-muted-foreground text-xs">{history.notes}</p>
                    )}
                    <p className="text-muted-foreground text-xs">
                      {new Date(history.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-heading text-base font-medium mb-4">Customer</h3>
            <div className="flex items-center gap-3">
              <User className="text-muted-foreground h-8 w-8" />
              <div>
                <p className="font-medium">{order.customerName}</p>
                <p className="text-muted-foreground text-sm">{order.customerEmail}</p>
              </div>
            </div>
          </Card>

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
                <p className="text-muted-foreground text-sm">Payment Method</p>
                <p className="text-sm font-medium">{order.payments[0]?.provider || "N/A"}</p>
              </div>
            </div>
          </Card>

          {order.invoices.length > 0 && (
            <Card className="p-6">
              <h3 className="font-heading text-base font-medium mb-4">Invoice</h3>
              {order.invoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-sm font-medium">{invoice.invoiceNumber}</p>
                    <p className="text-muted-foreground text-xs">
                      {new Date(invoice.issuedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Link href={`/admin/invoices/${invoice.id}`}>
                    <Button variant="outline" size="sm">
                      <FileText className="mr-2 h-4 w-4" />
                      View
                    </Button>
                  </Link>
                </div>
              ))}
            </Card>
          )}

          <Card className="p-6">
            <h3 className="font-heading text-base font-medium mb-4">Downloads & Licenses</h3>
            <div className="space-y-3">
              <div>
                <p className="text-muted-foreground text-sm">Entitlements</p>
                <p className="text-sm font-medium">{order.entitlements.length}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Licenses</p>
                <p className="text-sm font-medium">{order.licenses.length}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
