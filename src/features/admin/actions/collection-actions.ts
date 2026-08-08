"use server";

import { prisma } from "@/config/db";
import { collectionSchema } from "@/features/admin/schemas/admin";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { createAuditLog } from "@/features/admin/services/audit";
import { AUDIT_ACTIONS } from "@/features/admin/constants/admin";
import { z } from "zod";

export async function createCollection(formData: FormData) {
  try {
    const adminResult = await requireAdmin();
    if (!adminResult.authorized || !adminResult.user) {
      return { success: false, error: "UNAUTHORIZED" };
    }

    const rawData = {
      name: formData.get("name") as string,
      slug: formData.get("slug") as string,
      description: formData.get("description") as string,
      sortOrder: Number(formData.get("sortOrder")) || 0,
      isActive: formData.get("isActive") === "true",
    };

    const validated = collectionSchema.parse(rawData);

    const collection = await prisma.collection.create({
      data: {
        name: validated.name,
        slug: validated.slug,
        description: validated.description,
        sortOrder: validated.sortOrder,
        isActive: validated.isActive,
      },
    });

    await createAuditLog({
      action: AUDIT_ACTIONS.CREATE_COLLECTION,
      entityType: "Collection",
      entityId: collection.id,
      userId: adminResult.user.id,
      metadata: { name: collection.name },
    });

    return { success: true, data: collection };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: "VALIDATION_ERROR", details: error.errors };
    }
    return { success: false, error: "INTERNAL_ERROR" };
  }
}
