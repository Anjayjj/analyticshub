import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Download } from "lucide-react";
import Link from "next/link";
import { DownloadAuthorizationService } from "@/features/download/services/download-service";
import { DownloadHistory } from "@/components/features/download-history";

export default async function DashboardDownloadsPage() {
  const session = await auth();

  if (!session?.user) {
    redirect(ROUTES.LOGIN);
  }

  const downloads = await DownloadAuthorizationService.getUserDownloads(session.user.id);

  if (downloads.length === 0) {
    return (
      <div className="space-y-6">
        <SectionHeader
          title="Downloads"
          description="Your download history and purchased templates."
        />
        <EmptyState
          icon={<Download className="text-muted-foreground h-12 w-12" />}
          title="No downloads yet"
          description="Your download history will appear here after you purchase templates."
          action={
            <Link
              href={ROUTES.PRODUCTS}
              className="bg-primary text-primary-foreground hover:bg-primary/80 inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors"
            >
              Explore Templates
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Downloads"
        description="Your download history and purchased templates."
      />
      <DownloadHistory downloads={downloads} />
    </div>
  );
}
