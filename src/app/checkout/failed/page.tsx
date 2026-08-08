import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/config/db";
import { getOrderByOrderNumber } from "@/features/order/services/order-service";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { OrderStatusBadge } from "@/features/order/components/order-status-badge";
import { XCircle } from "lucide-react";
import Link from "next/link";

interface CheckoutFailedPageProps {
  searchParams: Promise<{ orderId?: string; orderNumber?: string }>;
}

export default async function CheckoutFailedPage({ searchParams }: CheckoutFailedPageProps) {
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
        payments: true,
      },
    });
  } else if (orderNumber) {
    order = await getOrderByOrderNumber(orderNumber);
  }

  if (order && order.userId !== session.user.id) {
    redirect("/dashboard/orders");
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 text-center">
      <XCircle className="text-red-500 mx-auto mb-4 h-16 w-16" />
      <h1 className="font-heading text-3xl font-bold mb-2">Payment Failed</h1>
      <p className="text-muted-foreground mb-8">
        We were unable to process your payment. Please try again or contact support if the problem persists.
      </p>

      {order && (
        <Card className="p-6 text-left mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Order Number</p>
              <p className="font-mono font-medium">{order.orderNumber}</p>
            </div>
            <OrderStatusBadge status={order.status} />
          </div>
        </Card>
      )}

      <div className="flex items-center justify-center gap-4">
        <Link href="/checkout">
          <Button>Try Again</Button>
        </Link>
        <Link href="/dashboard/orders">
          <Button variant="outline">View Orders</Button>
        </Link>
      </div>
    </div>
  );
}
