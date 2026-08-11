import { prisma as defaultPrisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import {
  CreateNotificationInput,
  DeliveryInput,
  NotificationFilters,
  type NotificationDelivery,
  type NotificationType,
  type DeliveryStatus,
  NotificationWithDeliveries,
} from "./notification-types";

export class NotificationService {
  private prisma: typeof defaultPrisma;

  constructor(prismaInstance?: typeof defaultPrisma) {
    this.prisma = prismaInstance || defaultPrisma;
  }

  async createNotification(input: CreateNotificationInput): Promise<NotificationWithDeliveries> {
    const { userId, type, title, message, data, expiresAt } = input;

    const notification = await this.prisma.notification.create({
      data: {
        userId,
        type,
        title,
        message,
        data: data as Prisma.InputJsonValue,
        expiresAt,
      },
      include: {
        deliveries: true,
      },
    });

    return notification as NotificationWithDeliveries;
  }

  async getNotificationsByUserId(
    userId: string,
    filters: NotificationFilters = {}
  ): Promise<{ notifications: NotificationWithDeliveries[]; total: number }> {
    const { type, isRead, isArchived, page = 1, limit = 20 } = filters;
    const skip = (page - 1) * limit;

    const where: Prisma.NotificationWhereInput = {
      userId,
      ...(type && { type }),
      ...(typeof isRead === "boolean" && { isRead }),
      ...(typeof isArchived === "boolean" && { isArchived }),
    };

    const [notifications, total] = await Promise.all([
      this.prisma.notification.findMany({
        where,
        include: { deliveries: true },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      this.prisma.notification.count({ where }),
    ]);

    return { notifications: notifications as NotificationWithDeliveries[], total };
  }

  async getUnreadCount(userId: string): Promise<number> {
    return this.prisma.notification.count({
      where: {
        userId,
        isRead: false,
        isArchived: false,
        OR: [
          { expiresAt: null },
          { expiresAt: { gt: new Date() } },
        ],
      },
    });
  }

  async markAsRead(id: string, userId: string): Promise<NotificationWithDeliveries | null> {
    const notification = await this.prisma.notification.findUnique({
      where: { id },
    });

    if (!notification || notification.userId !== userId) {
      return null;
    }

    return this.prisma.notification.update({
      where: { id },
      data: {
        isRead: true,
        readAt: new Date(),
      },
      include: { deliveries: true },
    }) as Promise<NotificationWithDeliveries>;
  }

  async markAllAsRead(userId: string): Promise<number> {
    const result = await this.prisma.notification.updateMany({
      where: {
        userId,
        isRead: false,
      },
      data: {
        isRead: true,
        readAt: new Date(),
      },
    });

    return result.count;
  }

  async archiveNotification(id: string, userId: string): Promise<NotificationWithDeliveries | null> {
    const notification = await this.prisma.notification.findUnique({
      where: { id },
    });

    if (!notification || notification.userId !== userId) {
      return null;
    }

    return this.prisma.notification.update({
      where: { id },
      data: { isArchived: true },
      include: { deliveries: true },
    }) as Promise<NotificationWithDeliveries>;
  }

  async getNotificationById(id: string, userId: string): Promise<NotificationWithDeliveries | null> {
    const notification = await this.prisma.notification.findFirst({
      where: {
        id,
        userId,
      },
      include: { deliveries: true },
    });

    return notification as NotificationWithDeliveries | null;
  }

  async createDelivery(input: DeliveryInput): Promise<NotificationDelivery> {
    const { notificationId, channel } = input;

    const delivery = await this.prisma.notificationDelivery.create({
      data: {
        notificationId,
        channel,
        status: "PENDING",
        attempts: 0,
      },
    });

    return delivery;
  }

  async updateDeliveryStatus(
    deliveryId: string,
    status: DeliveryStatus,
    options?: { errorMessage?: string; sentAt?: Date; failedAt?: Date }
  ): Promise<NotificationDelivery> {
    const data: Prisma.NotificationDeliveryUpdateInput = {
      status,
      attempts: { increment: 1 },
      updatedAt: new Date(),
    };

    if (options?.sentAt) data.sentAt = options.sentAt;
    if (options?.failedAt) data.failedAt = options.failedAt;
    if (options?.errorMessage) data.errorMessage = options.errorMessage;

    return this.prisma.notificationDelivery.update({
      where: { id: deliveryId },
      data,
    });
  }

  async getDeliveriesByNotificationId(notificationId: string): Promise<NotificationDelivery[]> {
    return this.prisma.notificationDelivery.findMany({
      where: { notificationId },
      orderBy: { createdAt: "desc" },
    });
  }
}
