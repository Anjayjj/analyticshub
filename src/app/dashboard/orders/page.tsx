import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getUserOrdersAction } from "@/features/order/actions/order-actions";
import { SectionHeader } from "@/components/dashboard/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Card } from "@/components/ui/card";
import { OrderStatusBadge } from "@/features/order/components/order-status-badge";
import { PaymentStatusBadge } from "@/features/order/components/payment-status-badge";
import { ShoppingBag, Search, Filter } from "lucide-react";
import Link from "next/link";
import { OrdersClient } from "./orders-client";

export default async function DashboardOrdersPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const result = await getUserOrdersAction();
  const orders = result.success ? result.orders : [];

  return (
    <div className="space-y-6">
      <SectionHeader title="Orders" description="View and manage your order history." />

      <OrdersClient initialOrders={orders} />
    </div>
  );
}
