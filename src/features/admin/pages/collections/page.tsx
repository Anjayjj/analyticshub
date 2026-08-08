import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { prisma } from "@/config/db";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Library } from "lucide-react";

export default async function AdminCollectionsPage() {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect(ROUTES.LOGIN);
  }

  const collections = await prisma.collection.findMany({
    include: { _count: { select: { productCollections: true } } },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Collections"
        description="Manage product collections."
        action={
          <Button>Create Collection</Button>
        }
      />

      {collections.length === 0 ? (
        <div className="rounded-xl border border-border bg-card">
          <EmptyState
            icon={<Library className="h-12 w-12 text-muted-foreground" />}
            title="No collections yet"
            description="Create your first collection to group products."
          />
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Name</th>
                  <th className="px-4 py-3 text-left font-medium">Slug</th>
                  <th className="px-4 py-3 text-left font-medium">Products</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {collections.map((collection) => (
                  <tr key={collection.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{collection.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{collection.slug}</td>
                    <td className="px-4 py-3 text-muted-foreground">{collection._count.productCollections}</td>
                    <td className="px-4 py-3">
                      <span className={cn("inline-flex items-center rounded-full px-2 py-1 text-xs font-medium", collection.isActive ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400")}>
                        {collection.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
