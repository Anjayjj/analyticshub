import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getUserOrdersAction } from "@/features/order/actions/order-actions";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Card } from "@/components/ui/card";
import { OrderStatusBadge } from "@/features/order/components/order-status-badge";
import { PaymentStatusBadge } from "@/features/order/components/payment-status-badge";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";

export default async function DashboardOrdersPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const result = await getUserOrdersAction();
  const orders = result.success ? result.orders : [];

  return (
    <div className="space-y-6">
      <SectionHeader title="Orders" description="View and manage your order history." />

      {orders.length === 0 ? (
        <Card>
          <EmptyState
            icon={<ShoppingBag className="text-muted-foreground h-12 w-12" />}
            title="No orders yet"
            description="Your order history will appear here after you make a purchase."
            action={
              <Link
                href="/products"
                className="bg-primary text-primary-foreground hover:bg-primary/80 inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors"
              >
                Browse Products
              </Link>
            }
          />
        </Card>
      ) : (
        <div className="border-border bg-card rounded-xl border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Order</th>
                  <th className="px-4 py-3 text-left font-medium">Date</th>
                  <th className="px-4 py-3 text-left font-medium">Products</th>
                  <th className="px-4 py-3 text-left font-medium">Total</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                  <th className="px-4 py-3 text-left font-medium">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {orders.map((order: any) => (
                  <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <Link
                        href={`/dashboard/orders/${order.id}`}
                        className="font-medium hover:underline"
                      >
                        {order.orderNumber}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                    </td>
                    <td className="px-4 py-3 font-medium">${order.total.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-4 py-3">
                      <PaymentStatusBadge status={order.paymentStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
