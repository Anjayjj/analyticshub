import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/config/db";
import { NotificationService } from "@/features/notification/services/notification-service";
import { NotificationType, NotificationFilters } from "@/features/notification/services/notification-types";

const notificationService = new NotificationService();

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") as NotificationType | undefined;
    const isRead = searchParams.get("isRead") === "true" ? true : searchParams.get("isRead") === "false" ? false : undefined;
    const isArchived = searchParams.get("isArchived") === "true" ? true : searchParams.get("isArchived") === "false" ? false : undefined;
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    const filters: NotificationFilters = {
      type,
      isRead,
      isArchived,
      page,
      limit,
    };

    const { notifications, total } = await notificationService.getNotificationsByUserId(session.user.id, filters);
    const unreadCount = await notificationService.getUnreadCount(session.user.id);

    return NextResponse.json({ notifications, total, unreadCount, page, limit });
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.user.role?.name !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const { userId, type, title, message, data, expiresAt } = body;

    if (!userId || !type || !title || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const notification = await notificationService.createNotification({
      userId,
      type,
      title,
      message,
      data,
      expiresAt: expiresAt ? new Date(expiresAt) : undefined,
    });

    return NextResponse.json(notification, { status: 201 });
  } catch (error) {
    console.error("Error creating notification:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
