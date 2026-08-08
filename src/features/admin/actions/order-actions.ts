"use server";

import { prisma } from "@/config/db";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { createAuditLog } from "@/features/admin/services/audit";
import { AUDIT_ACTIONS } from "@/features/admin/constants/admin";
import { ORDER_STATUSES } from "@/features/order/constants/order";
import { z } from "zod";

const updateOrderStatusSchema = z.object({
  orderId: z.string().min(1),
  status: z.enum([
    ORDER_STATUSES.PENDING_PAYMENT,
    ORDER_STATUSES.PAYMENT_PROCESSING,
    ORDER_STATUSES.PAID,
    ORDER_STATUSES.PAYMENT_FAILED,
    ORDER_STATUSES.EXPIRED,
    ORDER_STATUSES.CANCELLED,
    ORDER_STATUSES.REFUNDED,
  ]),
  notes: z.string().optional().nullable(),
});

export async function updateOrderStatusAction(formData: FormData) {
  try {
    const adminResult = await requireAdmin();
    if (!adminResult.authorized || !adminResult.user) {
      return { success: false, error: "UNAUTHORIZED" };
    }

    const rawData = {
      orderId: formData.get("orderId") as string,
      status: formData.get("status") as string,
      notes: formData.get("notes") as string | null,
    };

    const validated = updateOrderStatusSchema.parse(rawData);

    const order = await prisma.order.findUnique({
      where: { id: validated.orderId },
      include: { user: { select: { id: true, name: true, email: true } } },
    });

    if (!order) {
      return { success: false, error: "ORDER_NOT_FOUND" };
    }

    const updatedOrder = await prisma.order.update({
      where: { id: validated.orderId },
      data: {
        status: validated.status,
        ...(validated.status === ORDER_STATUSES.PAID && { paidAt: new Date() }),
        ...(validated.status === ORDER_STATUSES.CANCELLED && { cancelledAt: new Date() }),
        ...(validated.status === ORDER_STATUSES.EXPIRED && { expiredAt: new Date() }),
        histories: {
          create: {
            status: validated.status,
            notes: validated.notes || null,
          },
        },
      },
      include: {
        user: { select: { id: true, name: true, email: true } },
        items: true,
        payments: true,
        invoices: true,
        histories: { orderBy: { createdAt: "desc" } },
      },
    });

    await createAuditLog({
      action: AUDIT_ACTIONS.UPDATE_ORDER_STATUS,
      entityType: "Order",
      entityId: updatedOrder.id,
      userId: adminResult.user.id,
      metadata: {
        orderNumber: updatedOrder.orderNumber,
        previousStatus: order.status,
        newStatus: validated.status,
        notes: validated.notes,
      },
    });

    return { success: true, data: updatedOrder };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: "VALIDATION_ERROR", details: error.errors };
    }
    return { success: false, error: "INTERNAL_ERROR" };
  }
}
