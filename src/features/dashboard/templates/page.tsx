import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Package } from "lucide-react";
import Link from "next/link";
import { EntitlementService } from "@/features/entitlement/services/entitlement-service";
import { LicenseService } from "@/features/license/services/license-service";
import { DownloadButton } from "@/components/features/download-button";
import { LicenseCard } from "@/components/features/license-card";

export default async function DashboardTemplatesPage() {
  const session = await auth();

  if (!session?.user) {
    redirect(ROUTES.LOGIN);
  }

  const entitlements = await EntitlementService.getUserEntitlements(session.user.id);
  const licenses = await LicenseService.getUserLicenses(session.user.id);

  if (entitlements.length === 0) {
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

  return (
    <div className="space-y-6">
      <SectionHeader
        title="My Templates"
        description="Manage your purchased templates and versions."
      />

      <div className="grid gap-6">
        {entitlements.map((entitlement) => (
          <div key={entitlement.id} className="rounded-lg border p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold">{entitlement.product.title}</h3>
                <p className="text-muted-foreground text-sm">
                  Version {entitlement.version?.version || entitlement.product.version}
                </p>
              </div>
              <DownloadButton
                productId={entitlement.productId}
                entitlementId={entitlement.id}
                versionId={entitlement.versionId ?? undefined}
              />
            </div>

            {entitlement.version && (
              <div className="mt-4">
                <h4 className="text-sm font-medium">Changelog</h4>
                <p className="text-muted-foreground text-sm">{entitlement.version.changelog}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {licenses.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">My Licenses</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {licenses.map((license) => (
              <LicenseCard key={license.id} license={license} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
