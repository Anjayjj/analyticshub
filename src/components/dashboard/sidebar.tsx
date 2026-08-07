import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { DASHBOARD_ROUTES, type DashboardRouteKey } from "@/constants";
import {
  LayoutDashboard,
  Package,
  Download,
  Heart,
  ShoppingBag,
  FileText,
  HelpCircle,
  BookOpen,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard,
  Package,
  Download,
  Heart,
  ShoppingBag,
  FileText,
  HelpCircle,
  BookOpen,
  Settings,
};

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "border-border bg-background fixed inset-y-0 left-0 z-40 border-r transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex h-full flex-col">
        <div className="border-border flex h-16 items-center justify-between border-b px-4">
          {!collapsed && (
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-lg">
                <span className="text-sm font-bold">AH</span>
              </div>
              <span className="text-lg font-semibold tracking-tight">AnalyticsHub</span>
            </Link>
          )}
          <button
            onClick={onToggle}
            className="text-muted-foreground hover:bg-muted inline-flex items-center justify-center rounded-lg p-2 transition-colors"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {(Object.keys(DASHBOARD_ROUTES) as DashboardRouteKey[]).map((key) => {
            const route = DASHBOARD_ROUTES[key];
            const Icon = iconMap[route.icon] || Settings;
            const isActive = pathname === route.href || pathname.startsWith(route.href + "/");

            return (
              <Link
                key={key}
                href={route.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  route.disabled && "pointer-events-none opacity-50"
                )}
                title={collapsed ? route.label : undefined}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{route.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="border-border border-t p-3">
          <Link
            href="/"
            className="text-muted-foreground hover:bg-muted hover:text-foreground flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
            title={collapsed ? "Back to Home" : undefined}
          >
            <ChevronLeft className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Back to Home</span>}
          </Link>
        </div>
      </div>
    </aside>
  );
}
