import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { AdminLayoutClient } from "@/features/admin/components/admin-layout-client";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect(ROUTES.LOGIN);
  }

  return <AdminLayoutClient>{children}</AdminLayoutClient>;
}
