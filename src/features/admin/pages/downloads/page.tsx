import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { DownloadHistory } from "@/components/features/download-history";
import { prisma } from "@/config/db";

export default async function AdminDownloadsPage() {
  const result = await requireAdmin();
  if (!result.authorized) {
    return null;
  }

  const downloads = await prisma.download.findMany({
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      product: {
        select: {
          id: true,
          title: true,
          slug: true,
          thumbnail: true,
        },
      },
      productFile: {
        select: {
          id: true,
          name: true,
          originalFileName: true,
          mimeType: true,
          size: true,
        },
      },
      version: {
        select: {
          id: true,
          version: true,
        },
      },
      license: {
        select: {
          id: true,
          licenseKey: true,
          type: true,
          status: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Downloads"
        description="Monitor all download activity across the platform."
      />
      <DownloadHistory downloads={downloads} />
    </div>
  );
}
