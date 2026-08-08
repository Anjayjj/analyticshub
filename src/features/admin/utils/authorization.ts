import { auth } from "@/auth";
import { ROLES } from "@/constants";
import { hasRole } from "@/constants";

export async function requireAdmin() {
  const session = await auth();

  if (!session?.user) {
    return { authorized: false, reason: "UNAUTHORIZED" as const };
  }

  const userRole = session.user.role?.name;

  if (!userRole || !hasRole(userRole, ROLES.ADMIN)) {
    return { authorized: false, reason: "FORBIDDEN" as const };
  }

  return { authorized: true, user: session.user };
}

export function canManageProducts(userRole?: string): boolean {
  if (!userRole) return false;
  return hasRole(userRole, ROLES.ADMIN);
}

export function canPublishProducts(userRole?: string): boolean {
  if (!userRole) return false;
  return hasRole(userRole, ROLES.ADMIN);
}
