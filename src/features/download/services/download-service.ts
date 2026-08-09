import { prisma } from "@/config/db";
import { StorageService } from "@/features/storage/services/storage-service";
import { EntitlementService } from "@/features/entitlement/services/entitlement-service";
import { LicenseService } from "@/features/license/services/license-service";
import type { DownloadStatus } from "@prisma/client";

export class DownloadAuthorizationService {
  static async authorizeDownload(
    userId: string,
    productFileId: string,
    licenseId?: string
  ): Promise<{ authorized: boolean; error?: string; download?: any }> {
    const productFile = await prisma.productFile.findUnique({
      where: { id: productFileId },
      include: {
        product: true,
        version: true,
      },
    });

    if (!productFile) {
      return { authorized: false, error: "FILE_NOT_FOUND" };
    }

    if (!productFile.isActive) {
      return { authorized: false, error: "FILE_INACTIVE" };
    }

    if (productFile.product.status !== "PUBLISHED") {
      return { authorized: false, error: "PRODUCT_NOT_PUBLISHED" };
    }

    const entitlement = await EntitlementService.getEntitlementByProduct(userId, productFile.productId);
    if (!entitlement) {
      return { authorized: false, error: "NO_ENTITLEMENT" };
    }

    let license = null;
    if (licenseId) {
      license = await prisma.productLicense.findFirst({
        where: {
          id: licenseId,
          userId,
          status: "ACTIVE",
          OR: [
            { expiresAt: null },
            { expiresAt: { gt: new Date() } },
          ],
        },
      });

      if (!license) {
        return { authorized: false, error: "INVALID_LICENSE" };
      }

      if (license.maxDownloads && license.downloadCount >= license.maxDownloads) {
        return { authorized: false, error: "DOWNLOAD_LIMIT_EXCEEDED" };
      }
    }

    const download = await prisma.download.create({
      data: {
        userId,
        productId: productFile.productId,
        productFileId,
        versionId: productFile.versionId || undefined,
        orderId: entitlement.orderId,
        licenseId: license?.id,
        status: "AUTHORIZED",
        expiresAt: new Date(Date.now() + 3600 * 1000),
      },
      include: {
        product: true,
        productFile: true,
        version: true,
        license: true,
      },
    });

    return { authorized: true, download };
  }

  static async createSignedUrl(downloadId: string): Promise<{ url?: string; error?: string }> {
    const download = await prisma.download.findUnique({
      where: { id: downloadId },
      include: {
        productFile: true,
      },
    });

    if (!download) {
      return { error: "DOWNLOAD_NOT_FOUND" };
    }

    if (download.status === "DENIED") {
      return { error: "DOWNLOAD_DENIED" };
    }

    if (download.expiresAt && download.expiresAt < new Date()) {
      await prisma.download.update({
        where: { id: downloadId },
        data: { status: "FAILED" },
      });
      return { error: "DOWNLOAD_EXPIRED" };
    }

    try {
      const signedUrl = await StorageService.createSignedUrl(download.productFile.storageKey, 3600);

      await prisma.download.update({
        where: { id: downloadId },
        data: {
          status: "STARTED",
          downloadedAt: new Date(),
        },
      });

      if (download.licenseId) {
        await LicenseService.incrementDownloadCount(download.licenseId);
      }

      return { url: signedUrl };
    } catch (error) {
      await prisma.download.update({
        where: { id: downloadId },
        data: { status: "FAILED" },
      });
      return { error: "STORAGE_ERROR" };
    }
  }

  static async recordDownloadComplete(downloadId: string): Promise<void> {
    await prisma.download.update({
      where: { id: downloadId },
      data: { status: "COMPLETED" },
    });
  }

  static async recordDownloadFailed(downloadId: string): Promise<void> {
    await prisma.download.update({
      where: { id: downloadId },
      data: { status: "FAILED" },
    });
  }

  static async getUserDownloads(userId: string) {
    return prisma.download.findMany({
      where: { userId },
      include: {
        product: {
          select: {
            id: true,
            title: true,
            slug: true,
            thumbnail: true,
          },
        },
        productFile: {
          select: {
            id: true,
            name: true,
            originalFileName: true,
            mimeType: true,
            size: true,
          },
        },
        version: {
          select: {
            id: true,
            version: true,
          },
        },
        license: {
          select: {
            id: true,
            licenseKey: true,
            type: true,
            status: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }
}
