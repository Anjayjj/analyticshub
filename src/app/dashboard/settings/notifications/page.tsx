import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { SectionHeader } from "@/components/dashboard/section-header";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Bell, Mail, Smartphone } from "lucide-react";

export default async function NotificationPreferencesPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/notifications/preferences`, {
    cache: "no-store",
  });

  const preferences: Record<string, boolean> = {};
  if (response.ok) {
    const data = await response.json();
    data.forEach((pref: { type: string; channel: string; isEnabled: boolean }) => {
      preferences[`${pref.type}_${pref.channel}`] = pref.isEnabled;
    });
  }

  const notificationTypes = [
    { key: "ORDER_CREATED", label: "Order Updates", description: "Receive notifications about your orders", icon: Bell },
    { key: "PAYMENT_SUCCESS", label: "Payment Updates", description: "Receive notifications about payments", icon: Bell },
    { key: "PAYMENT_FAILED", label: "Payment Failures", description: "Receive notifications when payments fail", icon: Bell },
    { key: "INVOICE_ISSUED", label: "Invoice Updates", description: "Receive notifications about invoices", icon: Mail },
    { key: "LICENSE_ISSUED", label: "License Updates", description: "Receive notifications about licenses", icon: Bell },
    { key: "DOWNLOAD_AVAILABLE", label: "Download Updates", description: "Receive notifications when downloads are available", icon: Bell },
    { key: "PRODUCT_UPDATED", label: "Product Updates", description: "Receive notifications about product updates", icon: Bell },
    { key: "NEW_PRODUCT_VERSION", label: "New Versions", description: "Receive notifications about new product versions", icon: Bell },
    { key: "SECURITY_ALERT", label: "Security Alerts", description: "Receive notifications about security events", icon: Bell },
    { key: "SYSTEM_NOTIFICATION", label: "System Notifications", description: "Receive system notifications", icon: Smartphone },
  ];

  const channels = [
    { key: "EMAIL", label: "Email", icon: Mail },
    { key: "IN_APP", label: "In-App", icon: Bell },
    { key: "PUSH", label: "Push", icon: Smartphone },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Notification Preferences"
        description="Manage how you receive notifications."
      />

      <Card className="p-6">
        <div className="space-y-6">
          {notificationTypes.map((type) => (
            <div key={type.key} className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <type.icon className="text-muted-foreground mt-0.5 h-5 w-5" />
                <div>
                  <p className="font-medium">{type.label}</p>
                  <p className="text-muted-foreground text-sm">{type.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {channels.map((channel) => (
                  <div key={channel.key} className="flex items-center gap-2">
                    <Switch
                      id={`${type.key}_${channel.key}`}
                      defaultChecked={preferences[`${type.key}_${channel.key}`] ?? true}
                    />
                    <Label htmlFor={`${type.key}_${channel.key}`} className="text-sm">
                      {channel.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
