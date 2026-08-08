import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Settings } from "lucide-react";

export default async function AdminSettingsPage() {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect(ROUTES.LOGIN);
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Settings" description="Admin settings and configuration." />
      <div className="rounded-xl border border-border bg-card">
        <EmptyState
          icon={<Settings className="h-12 w-12 text-muted-foreground" />}
          title="Coming Soon"
          description="Admin settings will be available in a future update."
        />
      </div>
    </div>
  );
}
