import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Package } from "lucide-react";
import Link from "next/link";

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

      <EmptyState
        icon={<Package className="text-muted-foreground h-12 w-12" />}
        title="No templates yet"
        description="You haven't purchased any templates yet. Browse our marketplace to find the perfect template for your needs."
        action={
          <Link
            href={ROUTES.PRODUCTS}
            className="bg-primary text-primary-foreground hover:bg-primary/80 inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors"
          >
            Explore Marketplace
          </Link>
        }
      />
    </div>
  );
}
