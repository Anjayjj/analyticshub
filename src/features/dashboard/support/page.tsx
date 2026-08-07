import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { HelpCircle } from "lucide-react";
import Link from "next/link";

export default function DashboardSupportPage() {
  return (
    <div className="space-y-6">
      <SectionHeader title="Support" description="Get help and contact our support team." />
      <EmptyState
        icon={<HelpCircle className="text-muted-foreground h-12 w-12" />}
        title="Support Center"
        description="Need help? Contact our support team at support@analyticshub.io"
        action={
          <Link
            href="mailto:support@analyticshub.io"
            className="bg-primary text-primary-foreground hover:bg-primary/80 inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors"
          >
            Contact Support
          </Link>
        }
      />
    </div>
  );
}
