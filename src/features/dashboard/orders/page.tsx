import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function DashboardOrdersPage() {
  return (
    <div className="space-y-6">
      <SectionHeader title="Orders" description="View and manage your order history." />
      <div className="border-border bg-card rounded-xl border">
        <EmptyState
          icon={<ShoppingBag className="text-muted-foreground h-12 w-12" />}
          title="No orders yet"
          description="Your order history will appear here after you make a purchase."
          action={
            <Link
              href="/products"
              className="bg-primary text-primary-foreground hover:bg-primary/80 inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors"
            >
              Browse Products
            </Link>
          }
        />
      </div>
    </div>
  );
}
