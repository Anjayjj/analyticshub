"use server";

import { prisma } from "@/config/db";
import { categorySchema } from "@/features/admin/schemas/admin";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { createAuditLog } from "@/features/admin/services/audit";
import { AUDIT_ACTIONS } from "@/features/admin/constants/admin";
import { z } from "zod";

export async function createCategory(formData: FormData) {
  try {
    const adminResult = await requireAdmin();
    if (!adminResult.authorized || !adminResult.user) {
      return { success: false, error: "UNAUTHORIZED" };
    }

    const rawData = {
      name: formData.get("name") as string,
      slug: formData.get("slug") as string,
      description: formData.get("description") as string,
      icon: formData.get("icon") as string,
      parentId: formData.get("parentId") as string,
      sortOrder: Number(formData.get("sortOrder")) || 0,
      isActive: formData.get("isActive") === "true",
    };

    const validated = categorySchema.parse(rawData);

    const category = await prisma.category.create({
      data: {
        name: validated.name,
        slug: validated.slug,
        description: validated.description,
        icon: validated.icon,
        parentId: validated.parentId,
        sortOrder: validated.sortOrder,
        isActive: validated.isActive,
      },
    });

    await createAuditLog({
      action: AUDIT_ACTIONS.CREATE_CATEGORY,
      entityType: "Category",
      entityId: category.id,
      userId: adminResult.user.id,
      metadata: { name: category.name },
    });

    return { success: true, data: category };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: "VALIDATION_ERROR", details: error.errors };
    }
    return { success: false, error: "INTERNAL_ERROR" };
  }
}
