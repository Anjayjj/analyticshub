import { NextResponse } from "next/server";
import { prisma } from "@/config/db";
import { getPaymentProvider } from "@/features/payment/factory/payment-provider-factory";
import { PaymentService } from "@/features/order/services/payment-service";
import { OrderService } from "@/features/order/services/order-service";
import { OrderStateMachine } from "@/features/order/services/order-state-machine";
import { EntitlementService } from "@/features/entitlement/services/entitlement-service";
import { LicenseService } from "@/features/license/services/license-service";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ provider: string }> }
) {
  try {
    const { provider: providerParam } = await params;
    const providerName = providerParam.toUpperCase();
    const provider = getPaymentProvider(providerName);

    const contentType = request.headers.get("content-type") || "";
    let rawBody: string;

    if (contentType.includes("application/json")) {
      rawBody = await request.text();
    } else if (contentType.includes("application/x-www-form-urlencoded")) {
      const formData = await request.formData();
      const notification = formData.get("notification");
      rawBody = typeof notification === "string" ? notification : JSON.stringify(formData);
    } else {
      rawBody = await request.text();
    }

    const signature = request.headers.get("x-signature") || request.headers.get("x-callback-token") || "";

    const isValid = await provider.verifyWebhook(JSON.parse(rawBody), signature);
    if (!isValid) {
      return NextResponse.json({ success: false, error: "INVALID_SIGNATURE" }, { status: 401 });
    }

    const webhookPayload = await provider.parseWebhookPayload(JSON.parse(rawBody));

    let payment = await PaymentService.getPaymentByProviderId(webhookPayload.payload.order_id as string);
    if (!payment) {
      const orderId = webhookPayload.payload.order_id as string;
      const order = await prisma.order.findUnique({
        where: { orderNumber: orderId },
      });

      if (!order) {
        return NextResponse.json({ success: false, error: "ORDER_NOT_FOUND" }, { status: 404 });
      }

      payment = await PaymentService.getPaymentByOrderId(order.id);
      if (!payment) {
        return NextResponse.json({ success: false, error: "PAYMENT_NOT_FOUND" }, { status: 404 });
      }
    }

    const event = await PaymentService.recordPaymentEvent(payment.id, webhookPayload);
    if (!event || event.isProcessed) {
      return NextResponse.json({ success: true, message: "ALREADY_PROCESSED" }, { status: 200 });
    }

    const transactionStatus = webhookPayload.eventType.toLowerCase();
    const fraudStatus = (webhookPayload.payload.fraud_status as string)?.toLowerCase();

    if (providerName === "MIDTRANS") {
      if (transactionStatus === "capture" || transactionStatus === "settlement") {
        if (fraudStatus === "accept" || !fraudStatus) {
          await prisma.$transaction(async (_tx) => {
            await PaymentService.updatePaymentStatus(payment.id, "SUCCESS", webhookPayload.payload.transaction_id as string);
            const order = await OrderService.getOrderById(payment.orderId);
            if (order && OrderStateMachine.canTransition(order.status, "PAID")) {
              await OrderService.transitionOrderStatus(payment.orderId, "PAID", "Payment verified via webhook");
              await OrderService.markOrderAsPaid(payment.orderId, payment.id);
              await EntitlementService.createEntitlementFromOrder(payment.orderId);
              await LicenseService.createLicenseForOrder(payment.orderId);
            }
          });
        } else if (fraudStatus === "challenge") {
          await PaymentService.updatePaymentStatus(payment.id, "PROCESSING");
        } else {
          await PaymentService.updatePaymentStatus(payment.id, "FAILED");
        }
      } else if (transactionStatus === "pending") {
        await PaymentService.updatePaymentStatus(payment.id, "PROCESSING");
      } else if (transactionStatus === "deny" || transactionStatus === "cancel" || transactionStatus === "expire") {
        await prisma.$transaction(async (_tx) => {
          await PaymentService.updatePaymentStatus(payment.id, "FAILED");
          const order = await OrderService.getOrderById(payment.orderId);
          if (order && OrderStateMachine.canTransition(order.status, "PAYMENT_FAILED")) {
            await OrderService.transitionOrderStatus(payment.orderId, "PAYMENT_FAILED", `Payment ${transactionStatus} via webhook`);
          }
        });
      }
    } else if (providerName === "XENDIT") {
      const xenditStatus = transactionStatus;
      if (xenditStatus === "paid") {
        await prisma.$transaction(async (_tx) => {
          await PaymentService.updatePaymentStatus(payment.id, "SUCCESS", webhookPayload.payload.id as string);
          const order = await OrderService.getOrderById(payment.orderId);
          if (order && OrderStateMachine.canTransition(order.status, "PAID")) {
            await OrderService.transitionOrderStatus(payment.orderId, "PAID", "Payment verified via webhook");
            await OrderService.markOrderAsPaid(payment.orderId, payment.id);
            await EntitlementService.createEntitlementFromOrder(payment.orderId);
            await LicenseService.createLicenseForOrder(payment.orderId);
          }
        });
      } else if (xenditStatus === "expired") {
        await prisma.$transaction(async (_tx) => {
          await PaymentService.updatePaymentStatus(payment.id, "EXPIRED");
          const order = await OrderService.getOrderById(payment.orderId);
          if (order && OrderStateMachine.canTransition(order.status, "EXPIRED")) {
            await OrderService.transitionOrderStatus(payment.orderId, "EXPIRED", "Payment expired via webhook");
          }
        });
      } else {
        await PaymentService.updatePaymentStatus(payment.id, "PROCESSING");
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Webhook processing error:", error);
    return NextResponse.json({ success: false, error: "INTERNAL_ERROR" }, { status: 500 });
  }
}
