import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { LicenseCard } from "@/components/features/license-card";
import { LicenseService } from "@/features/license/services/license-service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/config/db";

export default async function AdminLicensesPage() {
  const result = await requireAdmin();
  if (!result.authorized) {
    return null;
  }

  const licenses = await prisma.productLicense.findMany({
    include: {
      product: {
        select: {
          id: true,
          title: true,
          slug: true,
          thumbnail: true,
        },
      },
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      order: {
        select: {
          id: true,
          orderNumber: true,
          createdAt: true,
        },
      },
    },
    orderBy: { issuedAt: "desc" },
    take: 100,
  });

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Licenses"
        description="Manage and monitor all software licenses."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {licenses.map((license) => (
          <Card key={license.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{license.product.title}</CardTitle>
                <span className="text-sm text-muted-foreground">{license.user?.email}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-muted-foreground text-sm">License Key</p>
                <code className="rounded bg-muted px-2 py-1 font-mono text-xs">{license.licenseKey}</code>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Type: {license.type}</span>
                <span className="text-sm">Downloads: {license.downloadCount}/{license.maxDownloads || "∞"}</span>
              </div>
              {license.expiresAt && (
                <p className="text-muted-foreground text-sm">
                  Expires: {new Date(license.expiresAt).toLocaleDateString()}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
