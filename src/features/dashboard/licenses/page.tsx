import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { FileText } from "lucide-react";

export default function DashboardLicensesPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Licenses"
        description="Manage your software licenses and activations."
      />
      <EmptyState
        icon={<FileText className="text-muted-foreground h-12 w-12" />}
        title="No licenses yet"
        description="Your licenses will appear here after you purchase a product."
      />
    </div>
  );
}
