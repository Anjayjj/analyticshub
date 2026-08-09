import crypto from "crypto";
import { prisma } from "@/config/db";
import { EntitlementService } from "@/features/entitlement/services/entitlement-service";
import type { LicenseStatus, ProductLicenseType } from "@prisma/client";

export class LicenseService {
  static generateLicenseKey(): string {
    const segments = [];
    for (let i = 0; i < 4; i++) {
      const segment = crypto.randomBytes(4).toString("hex").toUpperCase();
      segments.push(segment);
    }
    return segments.join("-");
  }

  static async createLicenseForOrder(orderId: string): Promise<void> {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { items: true },
    });

    if (!order || order.status !== "PAID") {
      return;
    }

    for (const item of order.items) {
      const existingLicense = await prisma.productLicense.findFirst({
        where: {
          orderId,
          productId: item.productId,
        },
      });

      if (existingLicense) {
        continue;
      }

      const productLicense = await prisma.productLicense.findFirst({
        where: {
          productId: item.productId,
          isDefault: true,
        },
      });

      if (!productLicense) {
        continue;
      }

      let licenseKey = "";
      let isUnique = false;
      let attempts = 0;

      while (!isUnique && attempts < 10) {
        licenseKey = this.generateLicenseKey();
        const existing = await prisma.productLicense.findFirst({
          where: { licenseKey },
        });
        isUnique = !existing;
        attempts++;
      }

      if (!isUnique) {
        throw new Error("Failed to generate unique license key");
      }

      await prisma.productLicense.update({
        where: { id: productLicense.id },
        data: {
          licenseKey,
          status: "ACTIVE",
          issuedAt: new Date(),
          userId: order.userId,
          orderId: order.id,
          ...(productLicense.duration ? { expiresAt: new Date(Date.now() + productLicense.duration * 24 * 60 * 60 * 1000) } : {}),
        },
      });
    }
  }

  static async getLicenseByKey(licenseKey: string) {
    return prisma.productLicense.findUnique({
      where: { licenseKey },
      include: {
        product: {
          select: {
            id: true,
            title: true,
            slug: true,
            thumbnail: true,
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        order: {
          select: {
            id: true,
            orderNumber: true,
            createdAt: true,
          },
        },
      },
    });
  }

  static async getUserLicenses(userId: string) {
    return prisma.productLicense.findMany({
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
        order: {
          select: {
            id: true,
            orderNumber: true,
            createdAt: true,
          },
        },
      },
      orderBy: { issuedAt: "desc" },
    });
  }

  static async validateLicense(licenseKey: string): Promise<boolean> {
    const license = await prisma.productLicense.findUnique({
      where: { licenseKey },
    });

    if (!license || license.status !== "ACTIVE") {
      return false;
    }

    if (license.expiresAt && license.expiresAt < new Date()) {
      await prisma.productLicense.update({
        where: { id: license.id },
        data: { status: "EXPIRED" },
      });
      return false;
    }

    if (license.maxDownloads && license.downloadCount >= license.maxDownloads) {
      return false;
    }

    return true;
  }

  static async incrementDownloadCount(licenseId: string): Promise<void> {
    await prisma.productLicense.update({
      where: { id: licenseId },
      data: {
        downloadCount: {
          increment: 1,
        },
      },
    });
  }

  static async updateLicenseStatus(licenseId: string, status: LicenseStatus): Promise<void> {
    const updateData: Record<string, unknown> = { status };

    if (status === "REVOKED") {
      updateData.revokedAt = new Date();
    } else if (status === "SUSPENDED") {
      updateData.suspendedAt = new Date();
    }

    await prisma.productLicense.update({
      where: { id: licenseId },
      data: updateData,
    });
  }

  static async revokeLicense(licenseId: string): Promise<void> {
    await this.updateLicenseStatus(licenseId, "REVOKED");
  }

  static async suspendLicense(licenseId: string): Promise<void> {
    await this.updateLicenseStatus(licenseId, "SUSPENDED");
  }

  static async restoreLicense(licenseId: string): Promise<void> {
    await prisma.productLicense.update({
      where: { id: licenseId },
      data: {
        status: "ACTIVE",
        revokedAt: null,
        suspendedAt: null,
      },
    });
  }

  static async setLicenseExpiration(licenseId: string, expiresAt: Date): Promise<void> {
    await prisma.productLicense.update({
      where: { id: licenseId },
      data: { expiresAt },
    });
  }

  static getLicenseTypeDisplayName(type: ProductLicenseType): string {
    const names: Record<ProductLicenseType, string> = {
      PERSONAL: "Personal",
      COMMERCIAL: "Commercial",
      ENTERPRISE: "Enterprise",
      LIFETIME: "Lifetime",
      SUBSCRIPTION: "Subscription",
    };
    return names[type] || type;
  }
}
