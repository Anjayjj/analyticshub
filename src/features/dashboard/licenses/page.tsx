import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { FileText } from "lucide-react";
import Link from "next/link";
import { LicenseService } from "@/features/license/services/license-service";
import { LicenseCard } from "@/components/features/license-card";

export default async function DashboardLicensesPage() {
  const session = await auth();

  if (!session?.user) {
    redirect(ROUTES.LOGIN);
  }

  const licenses = await LicenseService.getUserLicenses(session.user.id);

  if (licenses.length === 0) {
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

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Licenses"
        description="Manage your software licenses and activations."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {licenses.map((license) => (
          <LicenseCard key={license.id} license={license} />
        ))}
      </div>
    </div>
  );
}
