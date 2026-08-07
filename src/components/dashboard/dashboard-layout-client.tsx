"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { WorkspaceHeader } from "@/components/dashboard/workspace-header";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface DashboardLayoutClientProps {
  children: React.ReactNode;
}

export function DashboardLayoutClient({ children }: DashboardLayoutClientProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div
        className={cn(
          "flex flex-1 flex-col transition-all duration-300",
          sidebarCollapsed ? "ml-16" : "ml-64"
        )}
      >
        <WorkspaceHeader />

        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      <div className="fixed inset-0 z-50 md:hidden">
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
        )}
        <div
          className={cn(
            "bg-background border-border fixed inset-y-0 left-0 w-64 transform border-r transition-transform duration-300",
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="p-4">
            <div className="mb-4 flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2">
                <div className="bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-lg">
                  <span className="text-sm font-bold">AH</span>
                </div>
                <span className="text-lg font-semibold tracking-tight">AnalyticsHub</span>
              </Link>
              <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                <Menu className="h-5 w-5" />
              </Button>
            </div>
            <Sidebar collapsed={false} onToggle={() => {}} />
          </div>
        </div>
      </div>

      <button
        className="bg-primary text-primary-foreground fixed right-4 bottom-4 z-40 inline-flex items-center justify-center rounded-full p-3 shadow-lg md:hidden"
        onClick={() => setMobileMenuOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>
    </div>
  );
}
