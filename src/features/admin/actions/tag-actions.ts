"use server";

import { prisma } from "@/config/db";
import { tagSchema } from "@/features/admin/schemas/admin";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { createAuditLog } from "@/features/admin/services/audit";
import { AUDIT_ACTIONS } from "@/features/admin/constants/admin";
import { z } from "zod";

export async function createTag(formData: FormData) {
  try {
    const adminResult = await requireAdmin();
    if (!adminResult.authorized || !adminResult.user) {
      return { success: false, error: "UNAUTHORIZED" };
    }

    const rawData = {
      name: formData.get("name") as string,
      slug: formData.get("slug") as string,
    };

    const validated = tagSchema.parse(rawData);

    const tag = await prisma.tag.create({
      data: {
        name: validated.name,
        slug: validated.slug,
      },
    });

    await createAuditLog({
      action: AUDIT_ACTIONS.CREATE_TAG,
      entityType: "Tag",
      entityId: tag.id,
      userId: adminResult.user.id,
      metadata: { name: tag.name },
    });

    return { success: true, data: tag };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: "VALIDATION_ERROR", details: error.errors };
    }
    return { success: false, error: "INTERNAL_ERROR" };
  }
}
