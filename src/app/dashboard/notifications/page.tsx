import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { SectionHeader } from "@/components/dashboard/section-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Check, CheckCheck } from "lucide-react";
import Link from "next/link";
import { NotificationsClient } from "./notifications-client";

export default async function NotificationsPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Notifications"
        description="View and manage your notifications."
      />

      <NotificationsClient />
    </div>
  );
}
