import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/config/db";
import { NotificationType } from "@prisma/client";
import { NotificationChannel } from "@/features/notification/services/notification-types";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const preferences = await prisma.notificationPreference.findMany({
      where: { userId: session.user.id },
    });

    return NextResponse.json(preferences);
  } catch (error) {
    console.error("Error fetching notification preferences:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { type, channel, isEnabled } = body;

    if (!type || !channel) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const validTypes: NotificationType[] = [
      "ORDER_CREATED",
      "PAYMENT_SUCCESS",
      "PAYMENT_FAILED",
      "PAYMENT_EXPIRED",
      "ORDER_CANCELLED",
      "ORDER_REFUNDED",
      "INVOICE_ISSUED",
      "LICENSE_ISSUED",
      "DOWNLOAD_AVAILABLE",
      "PRODUCT_UPDATED",
      "NEW_PRODUCT_VERSION",
      "SECURITY_ALERT",
      "SYSTEM_NOTIFICATION",
    ];

    const validChannels: NotificationChannel[] = ["EMAIL", "IN_APP", "PUSH"];

    if (!validTypes.includes(type) || !validChannels.includes(channel)) {
      return NextResponse.json({ error: "Invalid type or channel" }, { status: 400 });
    }

    const preference = await prisma.notificationPreference.upsert({
      where: {
        userId_type_channel: {
          userId: session.user.id,
          type,
          channel,
        },
      },
      update: { isEnabled },
      create: {
        userId: session.user.id,
        type,
        channel,
        isEnabled: isEnabled ?? true,
      },
    });

    return NextResponse.json(preference);
  } catch (error) {
    console.error("Error updating notification preferences:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
