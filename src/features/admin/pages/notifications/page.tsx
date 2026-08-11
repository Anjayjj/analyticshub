import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import { requireAdmin } from "@/features/admin/utils/authorization";
import { SectionHeader } from "@/components/dashboard/section-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, Mail, Smartphone } from "lucide-react";

export default async function AdminNotificationsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; status?: string }>;
}) {
  const result = await requireAdmin();

  if (!result.authorized) {
    redirect(ROUTES.LOGIN);
  }

  const params = await searchParams;
  const page = Number(params.page) || 1;

  const query = new URLSearchParams();
  if (params.status) query.set("status", params.status);
  query.set("page", String(page));
  query.set("limit", "20");

  const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/admin/notifications?${query.toString()}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    return <div>Failed to load notifications</div>;
  }

  const data = await response.json();
  const { deliveries, total } = data;

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case "EMAIL":
        return <Mail className="h-4 w-4" />;
      case "PUSH":
        return <Smartphone className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: "bg-yellow-100 text-yellow-700",
      PROCESSING: "bg-blue-100 text-blue-700",
      SENT: "bg-green-100 text-green-700",
      FAILED: "bg-red-100 text-red-700",
      CANCELLED: "bg-gray-100 text-gray-700",
    };
    return (
      <span className={`text-xs font-medium px-2 py-1 rounded-full ${colors[status] || "bg-muted"}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Notifications" description="Monitor notification delivery." />

      {deliveries.length === 0 ? (
        <Card className="p-12 text-center">
          <Bell className="text-muted-foreground mx-auto mb-4 h-12 w-12" />
          <p className="text-muted-foreground text-sm">No notification deliveries found.</p>
        </Card>
      ) : (
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">User</th>
                  <th className="px-4 py-3 text-left font-medium">Type</th>
                  <th className="px-4 py-3 text-left font-medium">Channel</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                  <th className="px-4 py-3 text-left font-medium">Attempts</th>
                  <th className="px-4 py-3 text-left font-medium">Sent At</th>
                  <th className="px-4 py-3 text-left font-medium">Failed At</th>
                  <th className="px-4 py-3 text-left font-medium">Error</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {deliveries.map((delivery: any) => (
                  <tr key={delivery.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium">{delivery.notification.user.name || "Unknown"}</p>
                        <p className="text-xs text-muted-foreground">{delivery.notification.user.email}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-medium bg-muted px-2 py-1 rounded-full">
                        {delivery.notification.type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {getChannelIcon(delivery.channel)}
                        <span className="text-xs">{delivery.channel}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{getStatusBadge(delivery.status)}</td>
                    <td className="px-4 py-3">{delivery.attempts}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {delivery.sentAt ? new Date(delivery.sentAt).toLocaleString() : "-"}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {delivery.failedAt ? new Date(delivery.failedAt).toLocaleString() : "-"}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {delivery.errorMessage || "-"}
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
