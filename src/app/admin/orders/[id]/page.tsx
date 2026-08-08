import { redirect, notFound } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { OrderStatusBadge } from "@/features/order/components/order-status-badge";
import { PaymentStatusBadge } from "@/features/order/components/payment-status-badge";
import { OrderTimeline } from "@/features/order/components/order-timeline";
import { InvoiceCard } from "@/features/order/components/invoice-card";
import { updateOrderStatusAction } from "@/features/admin/actions/order-actions";
import { ORDER_STATUSES } from "@/features/order/constants/order";
import { PAYMENT_PROVIDER_LABELS } from "@/features/order/constants/order";
import { prisma } from "@/config/db";
import { ArrowLeft, FileText } from "lucide-react";
import Link from "next/link";

async function handleUpdateStatus(formData: FormData): Promise<void> {
  await updateOrderStatusAction(formData);
}

export default async function AdminOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect(ROUTES.LOGIN);
  }

  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      user: { select: { id: true, name: true, email: true, image: true } },
      items: { include: { product: { select: { id: true, title: true, slug: true, price: true } } } },
      payments: { include: { events: { orderBy: { receivedAt: "desc" } } }, orderBy: { createdAt: "desc" } },
      invoices: true,
      histories: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!order) {
    notFound();
  }

  const currentPayment = order.payments?.[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/orders">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <SectionHeader
            title={`Order ${order.orderNumber}`}
            description={`Placed on ${new Date(order.createdAt).toLocaleDateString()}`}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 space-y-4">
            <h3 className="text-lg font-semibold">Order Details</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Customer</p>
                <p className="font-medium">{order.customerName}</p>
                <p className="text-sm text-muted-foreground">{order.customerEmail}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Order Status</p>
                <OrderStatusBadge status={order.status} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Payment Status</p>
                <PaymentStatusBadge status={order.paymentStatus} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="font-medium">${Number(order.total).toFixed(2)}</p>
              </div>
              {order.paidAt && (
                <div>
                  <p className="text-sm text-muted-foreground">Paid At</p>
                  <p className="font-medium">{new Date(order.paidAt).toLocaleString()}</p>
                </div>
              )}
              {order.cancelledAt && (
                <div>
                  <p className="text-sm text-muted-foreground">Cancelled At</p>
                  <p className="font-medium">{new Date(order.cancelledAt).toLocaleString()}</p>
                </div>
              )}
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <h3 className="text-lg font-semibold">Order Items</h3>
            <div className="rounded-xl border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Product</th>
                    <th className="px-4 py-3 text-left font-medium">License</th>
                    <th className="px-4 py-3 text-right font-medium">Unit Price</th>
                    <th className="px-4 py-3 text-right font-medium">Qty</th>
                    <th className="px-4 py-3 text-right font-medium">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {order.items?.map((item: { id: string; productTitleSnapshot: string; versionSnapshot: string | null; unitPrice: unknown; quantity: number; subtotal: unknown; licenseType: string | null }) => (
                    <tr key={item.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium">{item.productTitleSnapshot}</p>
                          {item.versionSnapshot && (
                            <p className="text-xs text-muted-foreground">v{item.versionSnapshot}</p>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {item.licenseType || "-"}
                      </td>
                      <td className="px-4 py-3 text-right">
                        ${Number(item.unitPrice).toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {item.quantity}
                      </td>
                      <td className="px-4 py-3 text-right font-medium">
                        ${Number(item.subtotal).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {currentPayment && (
            <Card className="p-6 space-y-4">
              <h3 className="text-lg font-semibold">Payment Information</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Provider</p>
                  <p className="font-medium">{PAYMENT_PROVIDER_LABELS[currentPayment.provider]}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Payment Status</p>
                  <PaymentStatusBadge status={currentPayment.status} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Amount</p>
                  <p className="font-medium">${Number(currentPayment.amount).toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Payment Method</p>
                  <p className="font-medium">{currentPayment.paymentMethod || "-"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Provider Payment ID</p>
                  <p className="font-medium text-sm">{currentPayment.providerPaymentId || "-"}</p>
                </div>
                {currentPayment.paidAt && (
                  <div>
                    <p className="text-sm text-muted-foreground">Paid At</p>
                    <p className="font-medium">{new Date(currentPayment.paidAt).toLocaleString()}</p>
                  </div>
                )}
              </div>
            </Card>
          )}

          {order.histories && order.histories.length > 0 && (
            <Card className="p-6 space-y-4">
              <h3 className="text-lg font-semibold">Status History</h3>
              <OrderTimeline histories={order.histories} />
            </Card>
          )}

          {order.invoices && order.invoices.length > 0 && (
            <Card className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <FileText className="h-5 w-5 text-muted-foreground" />
                Invoice
              </h3>
              <InvoiceCard invoice={order.invoices[0]} orderNumber={order.orderNumber} />
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="p-6 space-y-4">
            <h3 className="text-lg font-semibold">Update Status</h3>
            <form action={handleUpdateStatus} className="space-y-4">
              <input type="hidden" name="orderId" value={order.id} />
              <div className="space-y-1">
                <label htmlFor="status" className="text-sm font-medium">New Status</label>
                <select
                  id="status"
                  name="status"
                  defaultValue={order.status}
                  className="h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  {Object.entries(ORDER_STATUSES).map(([value, label]) => (
                    <option key={value} value={value}>{String(label)}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label htmlFor="notes" className="text-sm font-medium">Notes (optional)</label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  placeholder="Add a note about this status change..."
                />
              </div>
              <Button type="submit" className="w-full">Update Status</Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
