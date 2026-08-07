import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Heart } from "lucide-react";
import Link from "next/link";

export default async function DashboardFavoritesPage() {
  const session = await auth();

  if (!session?.user) {
    redirect(ROUTES.LOGIN);
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Favorites" description="Templates you've saved for later." />

      <EmptyState
        icon={<Heart className="text-muted-foreground h-12 w-12" />}
        title="No favorites yet"
        description="Save templates you like to access them quickly later."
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
