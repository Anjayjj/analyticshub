import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ConsultationStatusBadge } from "@/features/crm/components/consultation-status-badge";

export default async function AdminConsultationsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; status?: string }>;
}) {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect(ROUTES.LOGIN);
  }

  const params = await searchParams;
  const page = Number(params.page) || 1;

  return (
    <div className="space-y-6">
      <SectionHeader title="Consultations" description="Manage consultation bookings." />

      <Card className="p-12 text-center">
        <p className="text-muted-foreground">No consultations found.</p>
      </Card>
    </div>
  );
}
