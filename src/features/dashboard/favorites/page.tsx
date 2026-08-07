import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Heart } from "lucide-react";

export default async function DashboardFavoritesPage() {
  const session = await auth();

  if (!session?.user) {
    redirect(ROUTES.LOGIN);
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Favorites" description="Templates you've saved for later." />

      <div className="border-border bg-card rounded-xl border">
        <EmptyState
          icon={Heart}
          title="No favorites yet"
          description="Save templates you like to access them quickly later."
          action={{ label: "Explore Templates", href: ROUTES.PRODUCTS }}
        />
      </div>
    </div>
  );
}
