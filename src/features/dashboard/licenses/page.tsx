import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/dashboard/empty-state";
import { FileText } from "lucide-react";

export default function DashboardLicensesPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Licenses"
        description="Manage your software licenses and activations."
      />
      <div className="border-border bg-card rounded-xl border">
        <EmptyState
          icon={FileText}
          title="No licenses yet"
          description="Your licenses will appear here after you purchase a product."
        />
      </div>
    </div>
  );
}
