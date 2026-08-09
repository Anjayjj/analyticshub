import { requireAdmin } from "@/features/admin/utils/authorization";
import { notFound } from "next/navigation";
import { SectionHeader } from "@/components/dashboard/section-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LicenseStatusBadge } from "@/components/features/license-status-badge";
import { LicenseService } from "@/features/license/services/license-service";
import { prisma } from "@/config/db";
import Link from "next/link";

export default async function AdminLicenseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const result = await requireAdmin();
  if (!result.authorized) {
    notFound();
  }

  const { id } = await params;

  const license = await prisma.productLicense.findUnique({
    where: { id },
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
  });

  if (!license) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <SectionHeader
          title="License Details"
          description="View and manage license information."
        />
        <Link
          href="/admin/licenses"
          className="bg-primary text-primary-foreground hover:bg-primary/80 inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        >
          Back to Licenses
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{license.product.title}</CardTitle>
            <LicenseStatusBadge status={license.status} />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-muted-foreground text-sm">License Key</p>
            <code className="rounded bg-muted px-2 py-1 font-mono text-xs">{license.licenseKey}</code>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">User</p>
            <p>{license.user?.email}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Type</p>
            <p>{license.type}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Downloads</p>
            <p>
              {license.downloadCount} / {license.maxDownloads || "∞"}
            </p>
          </div>
          {license.expiresAt && (
            <div>
              <p className="text-muted-foreground text-sm">Expires</p>
              <p>{new Date(license.expiresAt).toLocaleDateString()}</p>
            </div>
          )}
          {license.issuedAt && (
            <div>
              <p className="text-muted-foreground text-sm">Issued</p>
              <p>{new Date(license.issuedAt).toLocaleDateString()}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
