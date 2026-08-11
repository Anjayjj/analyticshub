import { type NotificationType, type NotificationDelivery } from "@prisma/client";

export type { NotificationType, NotificationDelivery };
export type NotificationChannel = "EMAIL" | "IN_APP" | "PUSH";

export type DeliveryStatus = "PENDING" | "PROCESSING" | "SENT" | "FAILED" | "CANCELLED";

export interface NotificationWithDeliveries {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data: Record<string, unknown> | null;
  isRead: boolean;
  isArchived: boolean;
  expiresAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  readAt: Date | null;
  deliveries: NotificationDelivery[];
}

export interface NotificationPreferenceInput {
  type: NotificationType;
  channel: NotificationChannel;
  isEnabled: boolean;
}

export interface CreateNotificationInput {
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, unknown>;
  expiresAt?: Date;
}

export interface NotificationFilters {
  type?: NotificationType;
  isRead?: boolean;
  isArchived?: boolean;
  page?: number;
  limit?: number;
}

export interface DeliveryInput {
  notificationId: string;
  channel: NotificationChannel;
}
