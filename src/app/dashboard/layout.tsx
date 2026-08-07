import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ROUTES } from "@/constants";
import { DashboardLayoutClient } from "@/components/dashboard/dashboard-layout-client";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session) {
    redirect(ROUTES.LOGIN);
  }

  return <DashboardLayoutClient>{children}</DashboardLayoutClient>;
}
