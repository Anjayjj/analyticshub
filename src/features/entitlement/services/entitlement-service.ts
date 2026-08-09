import { prisma } from "@/config/db";
import { OrderService } from "@/features/order/services/order-service";
import { OrderStateMachine } from "@/features/order/services/order-state-machine";
import type { EntitlementStatus } from "@prisma/client";

export class EntitlementService {
  static async createEntitlementFromOrder(orderId: string): Promise<void> {
    const order = await OrderService.getOrderById(orderId);
    if (!order || order.status !== "PAID") {
      return;
    }

    const existingEntitlement = await prisma.entitlement.findFirst({
      where: { orderId, productId: order.items[0]?.productId },
    });

    if (existingEntitlement) {
      return;
    }

    await prisma.$transaction(async (tx) => {
      for (const item of order.items) {
        const license = await prisma.productLicense.findFirst({
          where: {
            productId: item.productId,
            isDefault: true,
            status: "ACTIVE",
          },
        });

        const entitlement = await tx.entitlement.create({
          data: {
            userId: order.userId,
            orderId: order.id,
            productId: item.productId,
            licenseId: license?.id,
            versionId: item.versionSnapshot || undefined,
            status: "ACTIVE",
          },
        });

        await tx.entitlementItem.create({
          data: {
            entitlementId: entitlement.id,
            productId: item.productId,
            versionId: item.versionSnapshot || undefined,
            licenseId: license?.id,
            orderId: order.id,
          },
        });
      }
    });
  }

  static async getEntitlementByProduct(userId: string, productId: string) {
    return prisma.entitlement.findFirst({
      where: {
        userId,
        productId,
        status: "ACTIVE",
        OR: [
          { expiresAt: null },
          { expiresAt: { gt: new Date() } },
        ],
      },
      include: {
        product: true,
        license: true,
        version: true,
        items: true,
      },
    });
  }

  static async getUserEntitlements(userId: string) {
    return prisma.entitlement.findMany({
      where: {
        userId,
        status: "ACTIVE",
        OR: [
          { expiresAt: null },
          { expiresAt: { gt: new Date() } },
        ],
      },
      include: {
        product: {
          select: {
            id: true,
            title: true,
            slug: true,
            thumbnail: true,
            version: true,
          },
        },
        license: true,
        version: true,
        items: {
          include: {
            version: true,
            license: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  static async updateEntitlementStatus(
    entitlementId: string,
    status: EntitlementStatus,
    notes?: string
  ): Promise<void> {
    const updateData: Record<string, unknown> = { status };

    if (status === "REVOKED") {
      updateData.revokedAt = new Date();
    } else if (status === "SUSPENDED") {
      updateData.suspendedAt = new Date();
    }

    await prisma.entitlement.update({
      where: { id: entitlementId },
      data: updateData,
    });
  }

  static async validateEntitlement(userId: string, productId: string): Promise<boolean> {
    const entitlement = await this.getEntitlementByProduct(userId, productId);
    return entitlement !== null;
  }
}
