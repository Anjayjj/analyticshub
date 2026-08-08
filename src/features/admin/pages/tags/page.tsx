import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { prisma } from "@/config/db";
import { Button } from "@/components/ui/button";
import { Tags } from "lucide-react";

export default async function AdminTagsPage() {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect(ROUTES.LOGIN);
  }

  const tags = await prisma.tag.findMany({
    include: { _count: { select: { productTags: true } } },
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Tags"
        description="Manage product tags."
        action={
          <Button>Create Tag</Button>
        }
      />

      {tags.length === 0 ? (
        <div className="rounded-xl border border-border bg-card">
          <EmptyState
            icon={<Tags className="h-12 w-12 text-muted-foreground" />}
            title="No tags yet"
            description="Create your first tag to organize products."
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
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {tags.map((tag) => (
                  <tr key={tag.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{tag.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{tag.slug}</td>
                    <td className="px-4 py-3 text-muted-foreground">{tag._count.productTags}</td>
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
