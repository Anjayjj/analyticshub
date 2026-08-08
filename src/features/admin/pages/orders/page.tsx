import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { ShoppingBag } from "lucide-react";

export default async function AdminOrdersPage() {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect(ROUTES.LOGIN);
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Orders" description="Manage customer orders." />
      <div className="rounded-xl border border-border bg-card">
        <EmptyState
          icon={<ShoppingBag className="h-12 w-12 text-muted-foreground" />}
          title="No orders yet"
          description="Orders will appear here after checkout is implemented."
        />
      </div>
    </div>
  );
}
