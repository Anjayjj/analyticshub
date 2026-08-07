import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/dashboard/empty-state";
import { ShoppingBag } from "lucide-react";

export default function DashboardOrdersPage() {
  return (
    <div className="space-y-6">
      <SectionHeader title="Orders" description="View and manage your order history." />
      <div className="border-border bg-card rounded-xl border">
        <EmptyState
          icon={ShoppingBag}
          title="No orders yet"
          description="Your order history will appear here after you make a purchase."
        />
      </div>
    </div>
  );
}
