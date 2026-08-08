import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { prisma } from "@/config/db";
import { cn } from "@/lib/utils";
import { Package } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function AdminProductsPage() {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect(ROUTES.LOGIN);
  }

  const products = await prisma.product.findMany({
    where: { deletedAt: null },
    include: {
      category: { select: { name: true } },
      createdBy: { select: { name: true, email: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Products"
        description="Manage your product catalog."
        action={
          <Link href="/admin/products/new">
            <Button>Create Product</Button>
          </Link>
        }
      />

      {products.length === 0 ? (
        <div className="rounded-xl border border-border bg-card">
          <EmptyState
            icon={<Package className="h-12 w-12 text-muted-foreground" />}
            title="No products yet"
            description="Create your first product to get started."
            action={
              <Link href="/admin/products/new" className="bg-primary text-primary-foreground hover:bg-primary/80 inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors">
                Create Product
              </Link>
            }
          />
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Product</th>
                  <th className="px-4 py-3 text-left font-medium">Category</th>
                  <th className="px-4 py-3 text-left font-medium">Price</th>
                  <th className="px-4 py-3 text-left font-medium">Version</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                  <th className="px-4 py-3 text-left font-medium">Updated</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium">{product.title}</p>
                        <p className="text-xs text-muted-foreground">{product.slug}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{product.category?.name || "-"}</td>
                    <td className="px-4 py-3">
                      <span className="font-medium">${Number(product.price).toFixed(2)}</span>
                      {product.comparePrice && (
                        <span className="ml-2 text-xs text-muted-foreground line-through">${Number(product.comparePrice).toFixed(2)}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{product.version}</td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium",
                          product.status === "PUBLISHED" && "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
                          product.status === "DRAFT" && "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
                          product.status === "ARCHIVED" && "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400",
                          product.status === "UNPUBLISHED" && "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
                          product.status === "TRASHED" && "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                        )}
                      >
                        {product.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{new Date(product.updatedAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/products/${product.id}/edit`}>
                          <Button variant="ghost" size="sm">Edit</Button>
                        </Link>
                      </div>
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
