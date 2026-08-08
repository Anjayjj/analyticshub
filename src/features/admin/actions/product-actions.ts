"use server";

import { prisma } from "@/config/db";
import { productSchema } from "@/features/admin/schemas/admin";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { createAuditLog } from "@/features/admin/services/audit";
import { AUDIT_ACTIONS } from "@/features/admin/constants/admin";
import { z } from "zod";

export async function createProduct(formData: FormData) {
  try {
    const adminResult = await requireAdmin();
    if (!adminResult.authorized || !adminResult.user) {
      return { success: false, error: "UNAUTHORIZED" };
    }

    const rawData = {
      title: formData.get("title") as string,
      slug: formData.get("slug") as string,
      shortDescription: formData.get("shortDescription") as string,
      longDescription: formData.get("longDescription") as string,
      price: formData.get("price") as string,
      comparePrice: formData.get("comparePrice") as string,
      currency: formData.get("currency") as string,
      categoryId: formData.get("categoryId") as string,
      tagIds: [],
      collectionIds: [],
      status: formData.get("status") as string,
      visibility: formData.get("visibility") as string,
      seoTitle: formData.get("seoTitle") as string,
      seoDescription: formData.get("seoDescription") as string,
      seoKeywords: formData.get("seoKeywords") as string,
      compatibleExcelVersion: formData.get("compatibleExcelVersion") as string,
      version: formData.get("version") as string,
      thumbnail: formData.get("thumbnail") as string,
      coverImage: formData.get("coverImage") as string,
      demoUrl: formData.get("demoUrl") as string,
      previewUrl: formData.get("previewUrl") as string,
    };

    const validated = productSchema.parse(rawData);

    const product = await prisma.product.create({
      data: {
        title: validated.title,
        slug: validated.slug,
        shortDescription: validated.shortDescription,
        longDescription: validated.longDescription,
        price: validated.price,
        comparePrice: validated.comparePrice,
        currency: validated.currency,
        categoryId: validated.categoryId,
        status: validated.status,
        visibility: validated.visibility,
        seoTitle: validated.seoTitle,
        seoDescription: validated.seoDescription,
        seoKeywords: validated.seoKeywords,
        compatibleExcelVersion: validated.compatibleExcelVersion,
        version: validated.version,
        thumbnail: validated.thumbnail,
        coverImage: validated.coverImage,
        demoUrl: validated.demoUrl,
        previewUrl: validated.previewUrl,
        createdById: adminResult.user.id,
        updatedById: adminResult.user.id,
      },
    });

    await createAuditLog({
      action: AUDIT_ACTIONS.CREATE_PRODUCT,
      entityType: "Product",
      entityId: product.id,
      userId: adminResult.user.id,
      metadata: { title: product.title, status: product.status },
    });

    return { success: true, data: product };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: "VALIDATION_ERROR", details: error.errors };
    }
    return { success: false, error: "INTERNAL_ERROR" };
  }
}

export async function updateProduct(productId: string, formData: FormData) {
  try {
    const adminResult = await requireAdmin();
    if (!adminResult.authorized || !adminResult.user) {
      return { success: false, error: "UNAUTHORIZED" };
    }

    const existingProduct = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!existingProduct) {
      return { success: false, error: "PRODUCT_NOT_FOUND" };
    }

    const rawData = {
      title: formData.get("title") as string,
      slug: formData.get("slug") as string,
      shortDescription: formData.get("shortDescription") as string,
      longDescription: formData.get("longDescription") as string,
      price: formData.get("price") as string,
      comparePrice: formData.get("comparePrice") as string,
      currency: formData.get("currency") as string,
      categoryId: formData.get("categoryId") as string,
      tagIds: [],
      collectionIds: [],
      status: formData.get("status") as string,
      visibility: formData.get("visibility") as string,
      seoTitle: formData.get("seoTitle") as string,
      seoDescription: formData.get("seoDescription") as string,
      seoKeywords: formData.get("seoKeywords") as string,
      compatibleExcelVersion: formData.get("compatibleExcelVersion") as string,
      version: formData.get("version") as string,
      thumbnail: formData.get("thumbnail") as string,
      coverImage: formData.get("coverImage") as string,
      demoUrl: formData.get("demoUrl") as string,
      previewUrl: formData.get("previewUrl") as string,
    };

    const validated = productSchema.parse(rawData);

    const product = await prisma.product.update({
      where: { id: productId },
      data: {
        title: validated.title,
        slug: validated.slug,
        shortDescription: validated.shortDescription,
        longDescription: validated.longDescription,
        price: validated.price,
        comparePrice: validated.comparePrice,
        currency: validated.currency,
        categoryId: validated.categoryId,
        status: validated.status,
        visibility: validated.visibility,
        seoTitle: validated.seoTitle,
        seoDescription: validated.seoDescription,
        seoKeywords: validated.seoKeywords,
        compatibleExcelVersion: validated.compatibleExcelVersion,
        version: validated.version,
        thumbnail: validated.thumbnail,
        coverImage: validated.coverImage,
        demoUrl: validated.demoUrl,
        previewUrl: validated.previewUrl,
        updatedById: adminResult.user.id,
      },
    });

    await createAuditLog({
      action: AUDIT_ACTIONS.UPDATE_PRODUCT,
      entityType: "Product",
      entityId: product.id,
      userId: adminResult.user.id,
      metadata: { title: product.title, status: product.status },
    });

    return { success: true, data: product };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: "VALIDATION_ERROR", details: error.errors };
    }
    return { success: false, error: "INTERNAL_ERROR" };
  }
}

export async function deleteProduct(productId: string) {
  try {
    const adminResult = await requireAdmin();
    if (!adminResult.authorized || !adminResult.user) {
      return { success: false, error: "UNAUTHORIZED" };
    }

    const product = await prisma.product.update({
      where: { id: productId },
      data: { deletedAt: new Date() },
    });

    await createAuditLog({
      action: AUDIT_ACTIONS.DELETE_PRODUCT,
      entityType: "Product",
      entityId: product.id,
      userId: adminResult.user.id,
      metadata: { title: product.title },
    });

    return { success: true };
  } catch {
    return { success: false, error: "INTERNAL_ERROR" };
  }
}
