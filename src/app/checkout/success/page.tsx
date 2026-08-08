import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/config/db";
import { getOrderByOrderNumber } from "@/features/order/services/order-service";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { OrderStatusBadge } from "@/features/order/components/order-status-badge";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

interface CheckoutSuccessPageProps {
  searchParams: Promise<{ orderId?: string; orderNumber?: string }>;
}

export default async function CheckoutSuccessPage({ searchParams }: CheckoutSuccessPageProps) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const params = await searchParams;
  const orderId = params.orderId;
  const orderNumber = params.orderNumber;

  let order = null;

  if (orderId) {
    order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: true,
      },
    });
  } else if (orderNumber) {
    order = await getOrderByOrderNumber(orderNumber);
  }

  if (!order || order.userId !== session.user.id) {
    redirect("/dashboard/orders");
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 text-center">
      <CheckCircle2 className="text-green-500 mx-auto mb-4 h-16 w-16" />
      <h1 className="font-heading text-3xl font-bold mb-2">Order Confirmed!</h1>
      <p className="text-muted-foreground mb-8">
        Thank you for your purchase. Your order has been placed successfully.
      </p>

      <Card className="p-6 text-left mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-muted-foreground">Order Number</p>
            <p className="font-mono font-medium">{order.orderNumber}</p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>

        <div className="border-border border-t pt-4 mt-4">
          <p className="text-sm text-muted-foreground mb-2">Items</p>
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm mb-1">
              <span>
                {item.productTitleSnapshot} x{item.quantity}
              </span>
              <span className="font-medium">${item.subtotal.toFixed(2)}</span>
            </div>
          ))}
          <div className="flex justify-between text-base font-semibold mt-2 pt-2 border-t">
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>
      </Card>

      <div className="flex items-center justify-center gap-4">
        <Link href={`/dashboard/orders/${order.id}`}>
          <Button>View Order</Button>
        </Link>
        <Link href="/products">
          <Button variant="outline">Continue Shopping</Button>
        </Link>
      </div>
    </div>
  );
}
