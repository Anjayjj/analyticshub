import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ROUTES } from "@/constants";
import { Header } from "@/components/layout/header";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session) {
    redirect(ROUTES.LOGIN);
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <Header />
      <aside className="border-border bg-muted/30 hidden w-64 border-r md:block">
        <nav className="flex flex-col gap-1 p-4">
          <a
            href={ROUTES.DASHBOARD}
            className="hover:bg-muted flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
          >
            Dashboard
          </a>
          <a
            href={ROUTES.DASHBOARD_PROFILE}
            className="hover:bg-muted flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
          >
            Profile
          </a>
          <a
            href={ROUTES.DASHBOARD_SETTINGS}
            className="hover:bg-muted flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
          >
            Settings
          </a>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
