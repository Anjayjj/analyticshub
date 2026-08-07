"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell, Archive } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "New Template Available",
    message: "Check out our new Finance Dashboard template.",
    isRead: false,
    createdAt: new Date(),
  },
  {
    id: "2",
    title: "Update Available",
    message: "A new version of your purchased template is available.",
    isRead: false,
    createdAt: new Date(),
  },
  {
    id: "3",
    title: "Welcome to AnalyticsHub",
    message: "Thanks for joining! Explore our marketplace.",
    isRead: true,
    createdAt: new Date(),
  },
];

export function NotificationDropdown() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const archiveAll = () => {
    setNotifications(notifications.map((n) => ({ ...n, isArchived: true })));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="bg-primary absolute top-1 right-1 h-2 w-2 rounded-full" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>Notifications</span>
          {unreadCount > 0 && (
            <span className="text-muted-foreground text-xs">{unreadCount} unread</span>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {notifications.length === 0 ? (
          <div className="text-muted-foreground p-4 text-center text-sm">No notifications</div>
        ) : (
          notifications.map((notification) => (
            <DropdownMenuItem
              key={notification.id}
              className={`flex flex-col items-start gap-1 p-3 ${!notification.isRead ? "bg-muted/50" : ""}`}
              onSelect={() => markAsRead(notification.id)}
            >
              <div className="flex w-full items-start justify-between">
                <p className="text-sm font-medium">{notification.title}</p>
                {!notification.isRead && (
                  <span className="bg-primary h-2 w-2 shrink-0 rounded-full" />
                )}
              </div>
              <p className="text-muted-foreground text-xs">{notification.message}</p>
            </DropdownMenuItem>
          ))
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={archiveAll} className="cursor-pointer">
          <Archive className="mr-2 h-4 w-4" />
          Archive all
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
