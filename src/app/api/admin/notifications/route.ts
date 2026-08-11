import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/config/db";
import { NotificationService } from "@/features/notification/services/notification-service";

const notificationService = new NotificationService();

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.user.role?.name !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const status = searchParams.get("status") || undefined;

    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {};
    if (status) {
      where.status = status;
    }

    const [deliveries, total] = await Promise.all([
      prisma.notificationDelivery.findMany({
        where,
        include: {
          notification: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                },
              },
            },
          },
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.notificationDelivery.count({ where }),
    ]);

    return NextResponse.json({ deliveries, total, page, limit });
  } catch (error) {
    console.error("Error fetching admin notifications:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
