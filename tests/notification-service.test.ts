import { describe, it, expect, vi, beforeEach } from "vitest";
import { NotificationService } from "@/features/notification/services/notification-service";

describe("NotificationService", () => {
  let notificationService: NotificationService;
  let mockPrisma: any;

  beforeEach(() => {
    mockPrisma = {
      notification: {
        create: vi.fn(),
        findMany: vi.fn(),
        count: vi.fn(),
        findUnique: vi.fn(),
        findFirst: vi.fn(),
        update: vi.fn(),
        updateMany: vi.fn(),
        delete: vi.fn(),
      },
      notificationDelivery: {
        create: vi.fn(),
        update: vi.fn(),
        findMany: vi.fn(),
      },
      notificationPreference: {
        findMany: vi.fn(),
        upsert: vi.fn(),
      },
    };
    notificationService = new NotificationService();
    (notificationService as any).prisma = mockPrisma;
  });

  describe("createNotification", () => {
    it("should create notification with deliveries", async () => {
      mockPrisma.notification.create.mockResolvedValue({
        id: "notification-1",
        userId: "user-1",
        type: "ORDER_CREATED",
        title: "Order Created",
        message: "Your order has been created.",
        isRead: false,
        isArchived: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        readAt: null,
        deliveries: [],
      });

      const result = await notificationService.createNotification({
        userId: "user-1",
        type: "ORDER_CREATED",
        title: "Order Created",
        message: "Your order has been created.",
      });

      expect(result.id).toBe("notification-1");
      expect(mockPrisma.notification.create).toHaveBeenCalled();
    });
  });

  describe("markAsRead", () => {
    it("should mark notification as read for owner", async () => {
      mockPrisma.notification.findUnique.mockResolvedValue({
        id: "notification-1",
        userId: "user-1",
      });
      mockPrisma.notification.update.mockResolvedValue({
        id: "notification-1",
        isRead: true,
        readAt: new Date(),
      });

      const result = await notificationService.markAsRead("notification-1", "user-1");
      expect(result?.isRead).toBe(true);
    });

    it("should deny access to other users", async () => {
      mockPrisma.notification.findUnique.mockResolvedValue({
        id: "notification-1",
        userId: "user-2",
      });

      const result = await notificationService.markAsRead("notification-1", "user-1");
      expect(result).toBeNull();
    });
  });

  describe("markAllAsRead", () => {
    it("should mark all unread notifications as read", async () => {
      mockPrisma.notification.updateMany.mockResolvedValue({ count: 5 });

      const result = await notificationService.markAllAsRead("user-1");
      expect(result).toBe(5);
      expect(mockPrisma.notification.updateMany).toHaveBeenCalledWith({
        where: { userId: "user-1", isRead: false },
        data: { isRead: true, readAt: expect.any(Date) },
      });
    });
  });

  describe("getUnreadCount", () => {
    it("should return unread count", async () => {
      mockPrisma.notification.count.mockResolvedValue(3);

      const result = await notificationService.getUnreadCount("user-1");
      expect(result).toBe(3);
    });
  });
});
