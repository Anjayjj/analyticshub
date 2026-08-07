import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/dashboard/empty-state";
import { HelpCircle } from "lucide-react";

export default function DashboardSupportPage() {
  return (
    <div className="space-y-6">
      <SectionHeader title="Support" description="Get help and contact our support team." />
      <div className="border-border bg-card rounded-xl border">
        <EmptyState
          icon={HelpCircle}
          title="Support Center"
          description="Need help? Contact our support team at support@analyticshub.io"
        />
      </div>
    </div>
  );
}
