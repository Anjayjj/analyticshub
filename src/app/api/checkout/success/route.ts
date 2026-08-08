import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { OrderService } from "@/features/order/services/order-service";

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "UNAUTHORIZED" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get("orderId");
    const orderNumber = searchParams.get("orderNumber");

    if (!orderId && !orderNumber) {
      return NextResponse.json({ success: false, error: "ORDER_ID_REQUIRED" }, { status: 400 });
    }

    let order;
    if (orderId) {
      order = await OrderService.getOrderById(orderId);
    } else if (orderNumber) {
      order = await OrderService.getOrderByNumber(orderNumber);
    }

    if (!order) {
      return NextResponse.json({ success: false, error: "ORDER_NOT_FOUND" }, { status: 404 });
    }

    if (order.userId !== session.user.id) {
      return NextResponse.json({ success: false, error: "FORBIDDEN" }, { status: 403 });
    }

    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        status: order.status,
        paymentStatus: order.paymentStatus,
        total: order.total.toString(),
        currency: order.currency,
        paidAt: order.paidAt,
        items: order.items.map((item) => ({
          id: item.id,
          productTitleSnapshot: item.productTitleSnapshot,
          quantity: item.quantity,
          unitPrice: item.unitPrice.toString(),
          subtotal: item.subtotal.toString(),
        })),
      },
    });
  } catch {
    return NextResponse.json({ success: false, error: "INTERNAL_ERROR" }, { status: 500 });
  }
}
