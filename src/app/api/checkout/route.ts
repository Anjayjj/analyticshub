import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { OrderService } from "@/features/order/services/order-service";
import { PaymentService } from "@/features/order/services/payment-service";
import { getPaymentProvider } from "@/features/payment/factory/payment-provider-factory";
import { CartService } from "@/features/cart/services/cart-service";
import { Decimal } from "@prisma/client/runtime/library";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "UNAUTHORIZED" }, { status: 401 });
    }

    const body = await request.json();
    const { paymentMethod = "MANUAL" } = body;

    const cart = await CartService.getCart(session.user.id);
    if (!cart || cart.items.length === 0) {
      return NextResponse.json({ success: false, error: "Cart is empty" }, { status: 400 });
    }

    const customerEmail = session.user.email ?? "";
    const customerName = session.user.name ?? "Customer";

    const order = await OrderService.createOrder(
      session.user.id,
      cart.items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        licenseId: item.licenseId ?? undefined,
      })),
      customerEmail,
      customerName
    );

    const amount = new Decimal(order.total.toString());

    const payment = await PaymentService.createPayment(
      order.id,
      session.user.id,
      paymentMethod,
      amount
    );

    const provider = getPaymentProvider(paymentMethod);
    const paymentResult = await provider.createPayment({
      orderId: order.id,
      amount: amount.toString(),
      currency: order.currency,
      provider: paymentMethod,
      paymentMethod,
    });

    if (!paymentResult.success) {
      return NextResponse.json(
        { success: false, error: paymentResult.error || "Payment creation failed" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      orderNumber: order.orderNumber,
      paymentId: payment.id,
      redirectUrl: paymentResult.redirectUrl,
      amount: order.total.toString(),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "INTERNAL_ERROR" },
      { status: 500 }
    );
  }
}
