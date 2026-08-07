"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ROUTES, DASHBOARD_ROUTES } from "@/constants";
import { useRouter } from "next/navigation";
import { Search, FileText, Package, Settings, User } from "lucide-react";

const searchItems = [
  { label: "Overview", href: ROUTES.DASHBOARD, icon: Package },
  { label: "My Templates", href: ROUTES.DASHBOARD_TEMPLATES, icon: FileText },
  { label: "Downloads", href: ROUTES.DASHBOARD_DOWNLOADS, icon: Package },
  { label: "Favorites", href: ROUTES.DASHBOARD_FAVORITES, icon: FileText },
  { label: "Profile", href: ROUTES.DASHBOARD_PROFILE, icon: User },
  { label: "Settings", href: ROUTES.DASHBOARD_SETTINGS, icon: Settings },
  ...Object.values(DASHBOARD_ROUTES).map((route) => ({
    label: route.label,
    href: route.href,
    icon: route.icon === "LayoutDashboard" ? Package : FileText,
  })),
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredItems = searchItems.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Search</DialogTitle>
        </DialogHeader>
        <div className="relative">
          <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
          <Input
            placeholder="Type a command or search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
            autoFocus
          />
        </div>
        <div className="mt-2 max-h-64 overflow-y-auto">
          {filteredItems.length === 0 ? (
            <p className="text-muted-foreground py-4 text-center text-sm">No results found.</p>
          ) : (
            <div className="space-y-1">
              {filteredItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => {
                    router.push(item.href);
                    setOpen(false);
                  }}
                  className="hover:bg-muted flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors"
                >
                  <item.icon className="text-muted-foreground h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
