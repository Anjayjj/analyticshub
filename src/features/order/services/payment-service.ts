import { prisma } from "@/config/db";
import { Decimal } from "@prisma/client/runtime/library";
import type { PaymentStatus } from "@prisma/client";
import type { WebhookPayload } from "@/features/payment/types/payment";

export class PaymentService {
  static async createPayment(
    orderId: string,
    userId: string,
    provider: string,
    amount: Decimal,
    paymentMethod?: string
  ) {
    const existing = await prisma.payment.findFirst({
      where: {
        orderId,
        status: "PENDING",
      },
    });

    if (existing) {
      throw new Error("A pending payment already exists for this order");
    }

    return prisma.payment.create({
      data: {
        orderId,
        userId,
        provider: provider as any,
        amount,
        currency: "USD",
        status: "PENDING",
        paymentMethod: paymentMethod ?? null,
      },
      include: {
        events: true,
        order: true,
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });
  }

  static async getPaymentById(paymentId: string) {
    return prisma.payment.findUnique({
      where: { id: paymentId },
      include: {
        events: true,
        order: true,
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });
  }

  static async getPaymentByOrderId(orderId: string) {
    return prisma.payment.findFirst({
      where: { orderId },
      orderBy: { createdAt: "desc" },
      include: {
        events: true,
        order: true,
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });
  }

  static async getPaymentByProviderId(providerPaymentId: string) {
    return prisma.payment.findFirst({
      where: { providerPaymentId },
      orderBy: { createdAt: "desc" },
      include: {
        events: true,
        order: true,
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });
  }

  static async updatePaymentStatus(
    paymentId: string,
    status: PaymentStatus,
    providerPaymentId?: string,
    metadata?: Record<string, unknown>
  ) {
    const updateData: Record<string, unknown> = { status };

    if (providerPaymentId) {
      updateData.providerPaymentId = providerPaymentId;
    }

    if (status === "SUCCESS") {
      updateData.paidAt = new Date();
    } else if (status === "FAILED") {
      updateData.failedAt = new Date();
    } else if (status === "CANCELLED") {
      updateData.cancelledAt = new Date();
    }

    if (metadata) {
      updateData.metadata = metadata as any;
    }

    return prisma.payment.update({
      where: { id: paymentId },
      data: updateData,
      include: {
        events: true,
        order: true,
      },
    });
  }

  static async recordPaymentEvent(paymentId: string, event: WebhookPayload) {
    try {
      return await prisma.paymentEvent.create({
        data: {
          paymentId,
          provider: event.provider as any,
          eventId: event.eventId,
          eventType: event.eventType,
          payload: event.payload as any,
          metadata: { signature: event.signature } as any,
          receivedAt: new Date(),
        },
        include: {
          payment: true,
        },
      });
    } catch (error) {
      if (error instanceof Error && error.message.includes("Unique constraint")) {
        return await prisma.paymentEvent.findFirst({
          where: {
            provider: event.provider as any,
            eventId: event.eventId,
          },
          include: {
            payment: true,
          },
        });
      }
      throw error;
    }
  }

  static async createInvoice(order: any) {
    return prisma.invoice.create({
      data: {
        orderId: order.id,
        userId: order.userId,
        invoiceNumber: `INV-${order.orderNumber}`,
        subtotal: order.subtotal,
        discount: order.discount,
        tax: order.tax,
        total: order.total,
        currency: order.currency,
        status: "PENDING",
      },
      include: {
        order: true,
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });
  }
}

export const createPayment = PaymentService.createPayment;
export const getPaymentById = PaymentService.getPaymentById;
export const getPaymentByOrderId = PaymentService.getPaymentByOrderId;
export const updatePaymentStatus = PaymentService.updatePaymentStatus;
export const recordPaymentEvent = PaymentService.recordPaymentEvent;
export const createInvoice = PaymentService.createInvoice;

export function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `ORD-${timestamp}-${random}`;
}

export function calculateTotals(
  subtotal: number,
  discount: number,
  tax: number
): { total: number } {
  return {
    total: Math.max(0, subtotal - discount + tax),
  };
}
