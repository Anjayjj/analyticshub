import { prisma } from "@/lib/prisma";
import { EmailProvider } from "../types/email.types";
import type { EmailTemplateName } from "../providers/resend-email-provider";
import { ResendEmailProvider } from "../providers/resend-email-provider";
import { NotificationService } from "@/features/notification/services/notification-service";
import { NotificationChannel } from "@/features/notification/services/notification-types";
import type { NotificationType } from "@prisma/client";
import { Prisma } from "@prisma/client";

export interface EmailServiceConfig {
  provider: EmailProvider;
  platformName: string;
  supportEmail: string;
  defaultFrom: string;
}

export class EmailService {
  private notificationService: NotificationService;
  private config: EmailServiceConfig;

  constructor(config: EmailServiceConfig) {
    this.config = config;
    this.notificationService = new NotificationService();
  }

  async sendEmail(
    to: string,
    templateName: EmailTemplateName,
    data: Record<string, unknown>
  ): Promise<{ success: boolean; messageId?: string; error?: string }> {
    const result = await this.config.provider.sendTemplate(templateName, to, {
      ...data,
      platformName: this.config.platformName,
      supportEmail: this.config.supportEmail,
      year: new Date().getFullYear(),
    });

    return result;
  }

  async sendNotificationEmail(
    userId: string,
    notificationType: NotificationType,
    templateName: EmailTemplateName,
    data: Record<string, unknown>
  ): Promise<{ success: boolean; notificationId?: string; deliveryId?: string; error?: string }> {
    const notificationTitles: Record<NotificationType, string> = {
      ORDER_CREATED: "Order Created",
      PAYMENT_SUCCESS: "Payment Successful",
      PAYMENT_FAILED: "Payment Failed",
      PAYMENT_EXPIRED: "Payment Expired",
      ORDER_CANCELLED: "Order Cancelled",
      ORDER_REFUNDED: "Order Refunded",
      INVOICE_ISSUED: "Invoice Issued",
      LICENSE_ISSUED: "License Issued",
      DOWNLOAD_AVAILABLE: "Download Available",
      PRODUCT_UPDATED: "Product Updated",
      NEW_PRODUCT_VERSION: "New Product Version",
      SECURITY_ALERT: "Security Alert",
      SYSTEM_NOTIFICATION: "System Notification",
    };

    const notificationMessages: Record<NotificationType, string> = {
      ORDER_CREATED: "Your order has been created successfully.",
      PAYMENT_SUCCESS: "Your payment has been processed successfully.",
      PAYMENT_FAILED: "Your payment could not be processed.",
      PAYMENT_EXPIRED: "Your payment session has expired.",
      ORDER_CANCELLED: "Your order has been cancelled.",
      ORDER_REFUNDED: "Your order has been refunded.",
      INVOICE_ISSUED: "An invoice has been issued for your order.",
      LICENSE_ISSUED: "Your license key has been issued.",
      DOWNLOAD_AVAILABLE: "Your download is now available.",
      PRODUCT_UPDATED: "A product you have access to has been updated.",
      NEW_PRODUCT_VERSION: "A new version of your purchased product is available.",
      SECURITY_ALERT: "A security alert has been triggered for your account.",
      SYSTEM_NOTIFICATION: "You have a new system notification.",
    };

    const notification = await this.notificationService.createNotification({
      userId,
      type: notificationType,
      title: notificationTitles[notificationType],
      message: notificationMessages[notificationType],
      data,
    });

    const delivery = await this.notificationService.createDelivery({
      notificationId: notification.id,
      channel: "EMAIL",
    });

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { email: true },
    });

    if (!user?.email) {
      await this.notificationService.updateDeliveryStatus(delivery.id, "FAILED", {
        errorMessage: "User email not found",
        failedAt: new Date(),
      });
      return { success: false, notificationId: notification.id, deliveryId: delivery.id, error: "User email not found" };
    }

    const emailResult = await this.config.provider.sendTemplate(templateName, user.email, {
      ...data,
      platformName: this.config.platformName,
      supportEmail: this.config.supportEmail,
      year: new Date().getFullYear(),
    });

    if (emailResult.success) {
      await this.notificationService.updateDeliveryStatus(delivery.id, "SENT", {
        sentAt: new Date(),
      });
    } else {
      await this.notificationService.updateDeliveryStatus(delivery.id, "FAILED", {
        errorMessage: emailResult.error,
        failedAt: new Date(),
      });
    }

    return {
      success: emailResult.success,
      notificationId: notification.id,
      deliveryId: delivery.id,
      error: emailResult.error,
    };
  }

  async sendWelcomeEmail(userId: string, email: string): Promise<{ success: boolean; error?: string }> {
    const result = await this.config.provider.sendTemplate("welcome", email, {
      platformName: this.config.platformName,
      supportEmail: this.config.supportEmail,
      year: new Date().getFullYear(),
    });

    if (result.success) {
      await this.notificationService.createNotification({
        userId,
        type: "SYSTEM_NOTIFICATION",
        title: "Welcome",
        message: "Welcome to our platform!",
      });
    }

    return result;
  }
}
