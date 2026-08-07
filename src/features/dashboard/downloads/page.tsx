import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Download } from "lucide-react";

export default async function DashboardDownloadsPage() {
  const session = await auth();

  if (!session?.user) {
    redirect(ROUTES.LOGIN);
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Downloads"
        description="Your download history and purchased templates."
      />

      <div className="border-border bg-card rounded-xl border">
        <EmptyState
          icon={Download}
          title="No downloads yet"
          description="Your download history will appear here after you purchase templates."
          action={{ label: "Explore Templates", href: ROUTES.PRODUCTS }}
        />
      </div>
    </div>
  );
}
