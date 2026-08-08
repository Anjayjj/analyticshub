import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { StatCard } from "@/components/dashboard/stat-card";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { prisma } from "@/config/db";
import { Package, FileText, FolderTree, Activity } from "lucide-react";
import Link from "next/link";

export default async function AdminOverviewPage() {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect(ROUTES.LOGIN);
  }

  const [
    totalProducts,
    publishedProducts,
    draftProducts,
    archivedProducts,
    totalCategories,
    recentProducts,
    recentActivities,
  ] = await Promise.all([
    prisma.product.count({ where: { deletedAt: null } }),
    prisma.product.count({ where: { status: "PUBLISHED", deletedAt: null } }),
    prisma.product.count({ where: { status: "DRAFT", deletedAt: null } }),
    prisma.product.count({ where: { status: "ARCHIVED", deletedAt: null } }),
    prisma.category.count({ where: { isActive: true } }),
    prisma.product.findMany({
      where: { deletedAt: null },
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        status: true,
        createdAt: true,
        category: { select: { name: true } },
      },
    }),
    prisma.recentActivity.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { name: true, email: true } } },
    }),
  ]);

  return (
    <div className="space-y-8">
      <SectionHeader title="Dashboard Overview" description="Welcome to the admin dashboard. Here's what's happening." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Products" value={totalProducts.toString()} description={`${publishedProducts} published`} icon={Package} />
        <StatCard title="Published" value={publishedProducts.toString()} description="Live products" icon={FileText} />
        <StatCard title="Drafts" value={draftProducts.toString()} description="Awaiting review" icon={Package} />
        <StatCard title="Archived" value={archivedProducts.toString()} description="Not active" icon={Package} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Categories</h3>
            <FolderTree className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total Categories</span>
              <span className="text-sm font-medium">{totalCategories}</span>
            </div>
            <Link href="/admin/categories" className="block">
              <span className="text-sm text-primary hover:underline">Manage Categories →</span>
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Quick Actions</h3>
            <Activity className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="space-y-3">
            <Link href="/admin/products/new" className="block">
              <span className="text-sm text-primary hover:underline">+ Create New Product →</span>
            </Link>
            <Link href="/admin/products" className="block">
              <span className="text-sm text-primary hover:underline">Manage Products →</span>
            </Link>
            <Link href="/admin/tags" className="block">
              <span className="text-sm text-primary hover:underline">Manage Tags →</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Products</h3>
        {recentProducts.length === 0 ? (
          <EmptyState icon={<Package className="h-12 w-12 text-muted-foreground" />} title="No products yet" description="Create your first product to get started." />
        ) : (
          <div className="space-y-3">
            {recentProducts.map((product) => (
              <div key={product.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="text-sm font-medium">{product.title}</p>
                  <p className="text-xs text-muted-foreground">{product.category?.name || "No category"}</p>
                </div>
                <span className="text-xs text-muted-foreground">{new Date(product.createdAt).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        {recentActivities.length === 0 ? (
          <EmptyState icon={<Activity className="h-12 w-12 text-muted-foreground" />} title="No activity yet" description="Activity will appear here as you use the admin panel." />
        ) : (
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.entityType}</p>
                </div>
                <span className="text-xs text-muted-foreground">{new Date(activity.createdAt).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
