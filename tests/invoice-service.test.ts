import { describe, it, expect, vi, beforeEach } from "vitest";
import { InvoiceService } from "@/features/invoice/services/invoice-service";

describe("InvoiceService", () => {
  let invoiceService: InvoiceService;

  beforeEach(() => {
    invoiceService = new InvoiceService({
      invoice: {
        findFirst: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
        count: vi.fn(),
        findMany: vi.fn(),
        update: vi.fn(),
      } as any,
      order: {
        findUnique: vi.fn(),
      } as any,
    } as any);
  });

  describe("generateInvoiceNumber", () => {
    it("should generate invoice number with year prefix", async () => {
      const mockPrisma = (invoiceService as any).prisma;
      mockPrisma.invoice.findFirst.mockResolvedValue(null);

      const result = await invoiceService.generateInvoiceNumber();
      const year = new Date().getFullYear();

      expect(result).toMatch(new RegExp(`^INV-${year}-\\d{6}$`));
    });

    it("should increment invoice number sequentially", async () => {
      const mockPrisma = (invoiceService as any).prisma;
      mockPrisma.invoice.findFirst.mockResolvedValue({
        invoiceNumber: `INV-${new Date().getFullYear()}-000001`,
      });

      const result = await invoiceService.generateInvoiceNumber();
      expect(result).toBe(`INV-${new Date().getFullYear()}-000002`);
    });
  });

  describe("createInvoice", () => {
    it("should create invoice for paid order", async () => {
      const mockPrisma = (invoiceService as any).prisma;
      mockPrisma.invoice.findUnique.mockResolvedValue(null);
      mockPrisma.order.findUnique.mockResolvedValue({
        id: "order-1",
        userId: "user-1",
        status: "PAID",
        total: 100,
        subtotal: 100,
        discount: 0,
        tax: 0,
        currency: "USD",
        customerName: "John Doe",
        customerEmail: "john@example.com",
        billingAddress: { address: "123 Main St" },
        payments: [{ status: "SUCCESS" }],
        items: [],
      });
      mockPrisma.invoice.findFirst.mockResolvedValue(null);
      mockPrisma.invoice.create.mockResolvedValue({
        id: "invoice-1",
        orderId: "order-1",
        invoiceNumber: "INV-2026-000001",
      });

      const result = await invoiceService.createInvoice({
        orderId: "order-1",
        userId: "user-1",
        billingName: "John Doe",
        billingEmail: "john@example.com",
      });

      expect(result.id).toBe("invoice-1");
    });

    it("should prevent duplicate invoice creation", async () => {
      const mockPrisma = (invoiceService as any).prisma;
      mockPrisma.invoice.findUnique.mockResolvedValue({
        id: "existing-invoice",
        orderId: "order-1",
      });

      const result = await invoiceService.createInvoice({
        orderId: "order-1",
        userId: "user-1",
        billingName: "John Doe",
        billingEmail: "john@example.com",
      });

      expect(result.id).toBe("existing-invoice");
      expect(mockPrisma.invoice.create).not.toHaveBeenCalled();
    });

    it("should throw error for non-paid order", async () => {
      const mockPrisma = (invoiceService as any).prisma;
      mockPrisma.invoice.findUnique.mockResolvedValue(null);
      mockPrisma.order.findUnique.mockResolvedValue({
        id: "order-1",
        status: "PENDING_PAYMENT",
      });

      await expect(
        invoiceService.createInvoice({
          orderId: "order-1",
          userId: "user-1",
          billingName: "John Doe",
          billingEmail: "john@example.com",
        })
      ).rejects.toThrow("Order is not paid");
    });
  });

  describe("canUserAccessInvoice", () => {
    it("should allow owner to access invoice", async () => {
      const mockPrisma = (invoiceService as any).prisma;
      mockPrisma.invoice.findUnique.mockResolvedValue({ userId: "user-1" });

      const result = await invoiceService.canUserAccessInvoice("user-1", "invoice-1");
      expect(result).toBe(true);
    });

    it("should deny access to other users", async () => {
      const mockPrisma = (invoiceService as any).prisma;
      mockPrisma.invoice.findUnique.mockResolvedValue({ userId: "user-2" });

      const result = await invoiceService.canUserAccessInvoice("user-1", "invoice-1");
      expect(result).toBe(false);
    });
  });
});
