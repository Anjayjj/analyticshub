import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/dashboard/empty-state";
import { BookOpen } from "lucide-react";

export default function DashboardLearningPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Learning Center"
        description="Tutorials, guides, and resources to help you get the most out of AnalyticsHub."
      />
      <div className="border-border bg-card rounded-xl border">
        <EmptyState
          icon={BookOpen}
          title="Coming Soon"
          description="Our learning center is currently under development. Check back soon for tutorials and guides."
        />
      </div>
    </div>
  );
}
