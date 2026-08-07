import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { SearchBar } from "@/components/dashboard/search-bar";
import { NotificationDropdown } from "@/components/dashboard/notification-dropdown";
import { Command } from "lucide-react";
import { ROUTES } from "@/constants";
import Link from "next/link";

function getBreadcrumbs(pathname: string) {
  const segments = pathname.split("/").filter(Boolean);
  const crumbs: { label: string; href: string }[] = [
    { label: "Dashboard", href: ROUTES.DASHBOARD },
  ];
  let currentPath = "";

  segments.forEach((segment) => {
    if (segment === "dashboard") return;
    currentPath += `/${segment}`;
    const label = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ");
    crumbs.push({ label, href: currentPath });
  });

  return crumbs;
}

export function WorkspaceHeader() {
  const pathname = usePathname();
  const breadcrumbs = getBreadcrumbs(pathname);

  return (
    <header className="border-border bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-30 flex h-16 items-center justify-between border-b px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-2">
        {breadcrumbs.map((crumb, index) => (
          <div key={crumb.href} className="flex items-center gap-2">
            {index > 0 && <Command className="text-muted-foreground h-4 w-4" />}
            {index === breadcrumbs.length - 1 ? (
              <span className="text-sm font-medium">{crumb.label}</span>
            ) : (
              <Link
                href={crumb.href}
                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                {crumb.label}
              </Link>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden md:block">
          <SearchBar />
        </div>
        <ThemeToggle />
        <NotificationDropdown />
      </div>
    </header>
  );
}
