import { prisma } from "@/config/db";
import { InvoiceStatus, PrismaClient } from "@prisma/client";
import type { Prisma } from "@prisma/client";

export interface CreateInvoiceInput {
  orderId: string;
  userId: string;
  billingName: string;
  billingEmail: string;
  billingCompany?: string;
  billingAddress?: any;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface InvoiceWithDetails extends Prisma.InvoiceGetPayload<{
  include: {
    order: {
      include: {
        items: true;
        payments: true;
      };
    };
    user: true;
  };
}> {}

export class InvoiceService {
  constructor(private readonly prisma: PrismaClient) {}

  async generateInvoiceNumber(): Promise<string> {
    const year = new Date().getFullYear();
    const prefix = `INV-${year}-`;
    
    const lastInvoice = await this.prisma.invoice.findFirst({
      where: {
        invoiceNumber: {
          startsWith: prefix,
        },
      },
      orderBy: {
        invoiceNumber: "desc",
      },
    });

    let nextNumber = 1;
    if (lastInvoice) {
      const parts = lastInvoice.invoiceNumber.split("-");
      const lastNumber = parseInt(parts[parts.length - 1], 10);
      nextNumber = lastNumber + 1;
    }

    return `${prefix}${String(nextNumber).padStart(6, "0")}`;
  }

  async createInvoice(input: CreateInvoiceInput): Promise<InvoiceWithDetails> {
    const { orderId, userId, billingName, billingEmail, billingCompany, billingAddress } = input;

    const existingInvoice = await this.prisma.invoice.findUnique({
      where: { orderId },
      include: {
        order: {
          include: {
            items: true,
            payments: true,
          },
        },
        user: true,
      },
    });

    if (existingInvoice) {
      return existingInvoice as InvoiceWithDetails;
    }

    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: true,
        payments: true,
      },
    });

    if (!order) {
      throw new Error("Order not found");
    }

    if (order.status !== "PAID") {
      throw new Error("Order is not paid");
    }

    const payment = order.payments.find((p: any) => p.status === "SUCCESS");
    if (!payment) {
      throw new Error("No successful payment found for order");
    }

    const invoiceNumber = await this.generateInvoiceNumber();

    const invoice = await this.prisma.invoice.create({
      data: {
        orderId: order.id,
        userId: order.userId,
        invoiceNumber,
        subtotal: order.subtotal,
        discount: order.discount,
        tax: order.tax,
        total: order.total,
        currency: order.currency,
        status: "ISSUED",
        billingName,
        billingEmail,
        billingCompany,
        billingAddress: billingAddress as any,
        issuedAt: new Date(),
        paidAt: new Date(),
      },
      include: {
        order: {
          include: {
            items: true,
            payments: true,
          },
        },
        user: true,
      },
    });

    return invoice as InvoiceWithDetails;
  }

  async getInvoiceById(id: string): Promise<InvoiceWithDetails | null> {
    return this.prisma.invoice.findUnique({
      where: { id },
      include: {
        order: {
          include: {
            items: true,
            payments: true,
          },
        },
        user: true,
      },
    });
  }

  async getInvoiceByNumber(invoiceNumber: string): Promise<InvoiceWithDetails | null> {
    return this.prisma.invoice.findUnique({
      where: { invoiceNumber },
      include: {
        order: {
          include: {
            items: true,
            payments: true,
          },
        },
        user: true,
      },
    });
  }

  async getInvoiceByOrderId(orderId: string): Promise<InvoiceWithDetails | null> {
    return this.prisma.invoice.findUnique({
      where: { orderId },
      include: {
        order: {
          include: {
            items: true,
            payments: true,
          },
        },
        user: true,
      },
    });
  }

  async getInvoicesByUserId(
    userId: string,
    options: {
      page?: number;
      limit?: number;
      status?: InvoiceStatus;
    } = {}
  ): Promise<{ invoices: InvoiceWithDetails[]; total: number }> {
    const { page = 1, limit = 10, status } = options;
    const skip = (page - 1) * limit;

    const where: Prisma.InvoiceWhereInput = {
      userId,
      ...(status && { status }),
    };

    const [invoices, total] = await Promise.all([
      this.prisma.invoice.findMany({
        where,
        include: {
          order: {
            include: {
              items: true,
              payments: true,
            },
          },
          user: true,
        },
        orderBy: { issuedAt: "desc" },
        skip,
        take: limit,
      }),
      this.prisma.invoice.count({ where }),
    ]);

    return { invoices: invoices as InvoiceWithDetails[], total };
  }

  async getAllInvoices(options: {
    page?: number;
    limit?: number;
    status?: InvoiceStatus;
    search?: string;
  } = {}): Promise<{ invoices: InvoiceWithDetails[]; total: number }> {
    const { page = 1, limit = 10, status, search } = options;
    const skip = (page - 1) * limit;

    const where: Prisma.InvoiceWhereInput = {
      ...(status && { status }),
      ...(search && {
        OR: [
          { invoiceNumber: { contains: search, mode: "insensitive" } },
          { billingEmail: { contains: search, mode: "insensitive" } },
          { billingName: { contains: search, mode: "insensitive" } },
          { order: { orderNumber: { contains: search, mode: "insensitive" } } },
        ],
      }),
    };

    const [invoices, total] = await Promise.all([
      this.prisma.invoice.findMany({
        where,
        include: {
          order: {
            include: {
              items: true,
              payments: true,
            },
          },
          user: true,
        },
        orderBy: { issuedAt: "desc" },
        skip,
        take: limit,
      }),
      this.prisma.invoice.count({ where }),
    ]);

    return { invoices: invoices as InvoiceWithDetails[], total };
  }

  async voidInvoice(id: string): Promise<InvoiceWithDetails> {
    const invoice = await this.prisma.invoice.findUnique({
      where: { id },
      include: { order: true },
    });

    if (!invoice) {
      throw new Error("Invoice not found");
    }

    if (invoice.status === "VOID") {
      return invoice as InvoiceWithDetails;
    }

    const updated = await this.prisma.invoice.update({
      where: { id },
      data: {
        status: "VOID",
        cancelledAt: new Date(),
      },
      include: {
        order: {
          include: {
            items: true,
            payments: true,
          },
        },
        user: true,
      },
    });

    return updated as InvoiceWithDetails;
  }

  async canUserAccessInvoice(userId: string, invoiceId: string): Promise<boolean> {
    const invoice = await this.prisma.invoice.findUnique({
      where: { id: invoiceId },
      select: { userId: true },
    });

    return invoice?.userId === userId;
  }
}
