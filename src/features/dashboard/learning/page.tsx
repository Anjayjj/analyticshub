import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { BookOpen } from "lucide-react";

export default function DashboardLearningPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Learning Center"
        description="Tutorials, guides, and resources to help you get the most out of AnalyticsHub."
      />
      <EmptyState
        icon={<BookOpen className="text-muted-foreground h-12 w-12" />}
        title="Coming Soon"
        description="Our learning center is currently under development. Check back soon for tutorials and guides."
      />
    </div>
  );
}
