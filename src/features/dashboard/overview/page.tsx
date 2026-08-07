import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { StatCard } from "@/components/dashboard/stat-card";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Package, Download, Heart, Activity, Crown, FileCheck, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default async function DashboardOverviewPage() {
  const session = await auth();

  if (!session?.user) {
    redirect(ROUTES.LOGIN);
  }

  const stats = [
    {
      title: "Templates Owned",
      value: "0",
      description: "No templates yet",
      icon: Package,
    },
    {
      title: "Downloads",
      value: "0",
      description: "No downloads yet",
      icon: Download,
    },
    {
      title: "Favorites",
      value: "0",
      description: "No favorites yet",
      icon: Heart,
    },
    {
      title: "Last Activity",
      value: "Never",
      description: "Get started today",
      icon: Activity,
    },
  ];

  return (
    <div className="space-y-8">
      <SectionHeader
        title="Welcome back!"
        description={`Hello, ${session.user.name || "User"}! Here's what's happening with your account.`}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="border-border bg-card rounded-xl border p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Membership Status</h3>
            <Crown className="text-muted-foreground h-5 w-5" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">Current Plan</span>
              <span className="text-sm font-medium">Free</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">Status</span>
              <span className="text-sm font-medium text-green-600 dark:text-green-400">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">Renewal Date</span>
              <span className="text-sm font-medium">-</span>
            </div>
            <Link
              href="/pricing"
              className="bg-primary text-primary-foreground hover:bg-primary/80 mt-4 inline-flex w-full items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors"
            >
              Upgrade Plan
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="border-border bg-card rounded-xl border p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">License Status</h3>
            <FileCheck className="text-muted-foreground h-5 w-5" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">Active Licenses</span>
              <span className="text-sm font-medium">0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">Expiring Soon</span>
              <span className="text-sm font-medium">0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">Total Products</span>
              <span className="text-sm font-medium">0</span>
            </div>
            <Link
              href={ROUTES.PRODUCTS}
              className="border-border bg-background hover:bg-muted mt-4 inline-flex w-full items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium transition-colors"
            >
              Browse Templates
            </Link>
          </div>
        </div>
      </div>

      <div className="border-border bg-card rounded-xl border p-6">
        <h3 className="mb-4 text-lg font-semibold">Recent Activity</h3>
        <EmptyState
          icon={<Activity className="text-muted-foreground h-12 w-12" />}
          title="No recent activity"
          description="Start exploring templates to see your activity here."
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
    </div>
  );
}
