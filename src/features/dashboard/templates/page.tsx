import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Package } from "lucide-react";

export default async function DashboardTemplatesPage() {
  const session = await auth();

  if (!session?.user) {
    redirect(ROUTES.LOGIN);
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="My Templates"
        description="Manage your purchased templates and versions."
      />

      <div className="border-border bg-card rounded-xl border">
        <EmptyState
          icon={Package}
          title="No templates yet"
          description="You haven't purchased any templates yet. Browse our marketplace to find the perfect template for your needs."
          action={{ label: "Explore Marketplace", href: ROUTES.PRODUCTS }}
        />
      </div>
    </div>
  );
}
