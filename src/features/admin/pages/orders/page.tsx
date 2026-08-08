import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { prisma } from "@/config/db";
import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/features/order/constants/order";
import { OrderTable } from "@/features/order/components/order-table";
import { Package } from "lucide-react";
import Link from "next/link";

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; status?: string; paymentStatus?: string }>;
}) {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect(ROUTES.LOGIN);
  }

  const params = await searchParams;
  const page = Number(params.page) || 1;
  const status = params.status as keyof typeof ORDER_STATUSES | undefined;
  const paymentStatus = params.paymentStatus as keyof typeof PAYMENT_STATUSES | undefined;

  const [allOrders, total] = await Promise.all([
    prisma.order.findMany({
      where: {
        ...(status && { status }),
        ...(paymentStatus && { paymentStatus }),
      },
      include: {
        user: { select: { id: true, name: true, email: true, image: true } },
        items: { include: { product: { select: { id: true, title: true, slug: true } } } },
        payments: { orderBy: { createdAt: "desc" }, take: 1 },
        invoices: true,
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * 20,
      take: 20,
    }),
    prisma.order.count({
      where: {
        ...(status && { status }),
        ...(paymentStatus && { paymentStatus }),
      },
    }),
  ]);

  const totalPages = Math.ceil(total / 20);

  return (
    <div className="space-y-6">
      <SectionHeader title="Orders" description="Manage customer orders." />

      <div className="rounded-xl border border-border bg-card p-4">
        <form method="GET" className="flex flex-wrap items-end gap-4">
          <div className="space-y-1">
            <label htmlFor="status" className="text-sm font-medium">Status</label>
            <select
              id="status"
              name="status"
              defaultValue={status || ""}
              className="h-9 rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="">All</option>
              {Object.entries(ORDER_STATUSES).map(([value, label]) => (
                <option key={value} value={value}>{String(label)}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label htmlFor="paymentStatus" className="text-sm font-medium">Payment Status</label>
            <select
              id="paymentStatus"
              name="paymentStatus"
              defaultValue={paymentStatus || ""}
              className="h-9 rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="">All</option>
              {Object.entries(PAYMENT_STATUSES).map(([value, label]) => (
                <option key={value} value={value}>{String(label)}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="h-9 rounded-lg bg-primary px-4 py-1 text-sm font-medium text-primary-foreground hover:bg-primary/80 transition-colors"
          >
            Filter
          </button>
          {(status || paymentStatus) && (
            <Link
              href="/admin/orders"
              className="text-sm text-primary hover:underline"
            >
              Clear filters
            </Link>
          )}
        </form>
      </div>

      {total === 0 ? (
        <div className="rounded-xl border border-border bg-card">
          <EmptyState
            icon={<Package className="h-12 w-12 text-muted-foreground" />}
            title="No orders yet"
            description="Orders will appear here after checkout is implemented."
          />
        </div>
      ) : (
        <OrderTable
          orders={allOrders}
          currentPage={page}
          totalPages={totalPages}
        />
      )}
    </div>
  );
}
