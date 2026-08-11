import { prisma } from "@/config/db";
import { Decimal } from "@prisma/client/runtime/library";
import { OrderStateMachine } from "./order-state-machine";
import { CartService } from "@/features/cart/services/cart-service";
import type { OrderStatus } from "@prisma/client";

export class OrderService {
  static generateOrderNumber(): string {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `ORD-${timestamp}-${random}`;
  }

  static async createOrder(
    userId: string,
    cartItems: Array<{productId: string; quantity: number; licenseId?: string}>,
    customerEmail: string,
    customerName: string,
    billingAddress?: Record<string, unknown>,
    shippingAddress?: Record<string, unknown>,
    notes?: string,
    couponId?: string,
    discountId?: string
  ) {
    const validation = await CartService.validateCartItems(cartItems);
    if (!validation.valid) {
      throw new Error(validation.error);
    }

    const products = await prisma.product.findMany({
      where: {
        id: {
          in: cartItems.map(item => item.productId),
        },
      },
      include: {
        category: true,
        licenses: true,
      },
    });

    const productMap = new Map(products.map(p => [p.id, p]));

    const orderItems = cartItems.map(item => {
      const product = productMap.get(item.productId)!;
      const license = item.licenseId ? product.licenses.find(l => l.id === item.licenseId) : product.licenses.find(l => l.isDefault);
      const unitPrice = new Decimal(license?.price ?? product.price);
      const subtotal = unitPrice.mul(new Decimal(item.quantity));

      return {
        productId: product.id,
        quantity: item.quantity,
        licenseType: license?.type ?? null,
        unitPrice,
        subtotal,
        productTitleSnapshot: product.title,
        productSlugSnapshot: product.slug,
        versionSnapshot: product.version,
        thumbnailSnapshot: product.thumbnail ?? null,
        categorySnapshot: product.category?.name ?? null,
      };
    });

    const subtotal = orderItems.reduce((sum, item) => sum.add(item.subtotal), new Decimal(0));
    const discount = new Decimal(0);
    const tax = new Decimal(0);
    const total = subtotal.sub(discount).add(tax);

    return prisma.$transaction(async (tx) => {
      const order = await tx.order.create({
        data: {
          orderNumber: this.generateOrderNumber(),
          userId,
          currency: "USD",
          subtotal,
          discount,
          tax,
          total,
          status: "PENDING_PAYMENT",
          paymentStatus: "PENDING",
          customerEmail,
          customerName,
          billingAddress: billingAddress as any,
          shippingAddress: shippingAddress as any,
          notes: notes ?? null,
          couponId: couponId ?? null,
          discountId: discountId ?? null,
          items: {
            create: orderItems,
          },
          histories: {
            create: {
              status: "PENDING_PAYMENT",
              notes: "Order created",
            },
          },
        },
        include: {
          items: true,
          payments: true,
          histories: true,
          user: {
            select: {
              id: true,
              email: true,
              name: true,
            },
          },
        },
      });

      const cart = await tx.cart.findUnique({
        where: { userId },
      });

      if (cart) {
        await tx.cartItem.deleteMany({
          where: { cartId: cart.id },
        });
      }

      return order;
    });
  }

  static async getOrderById(orderId: string) {
    return prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        payments: true,
        histories: true,
        invoices: true,
        licenses: true,
        entitlements: true,
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });
  }

  static async getOrderByNumber(orderNumber: string) {
    return prisma.order.findUnique({
      where: { orderNumber },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        payments: true,
        histories: true,
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });
  }

  static async getUserOrders(userId: string) {
    return prisma.order.findMany({
      where: { userId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        payments: true,
        histories: true,
        invoices: true,
        licenses: true,
        entitlements: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }

  static async transitionOrderStatus(orderId: string, nextStatus: OrderStatus, notes?: string) {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { histories: true },
    });

    if (!order) {
      throw new Error("Order not found");
    }

    const history = OrderStateMachine.transition(order, nextStatus, notes);

    return prisma.$transaction(async (tx) => {
      const updatedOrder = await tx.order.update({
        where: { id: orderId },
        data: { status: nextStatus },
      });

      await tx.orderStatusHistory.create({
        data: {
          orderId,
          status: nextStatus,
          notes: notes ?? history.notes,
        },
      });

      return updatedOrder;
    });
  }

  static async markOrderAsPaid(orderId: string, paymentId: string) {
    return prisma.order.update({
      where: { id: orderId },
      data: {
        status: "PAID",
        paymentStatus: "SUCCESS",
        paidAt: new Date(),
      },
    });
  }

  static async markOrderAsFailed(orderId: string) {
    return prisma.order.update({
      where: { id: orderId },
      data: {
        status: "PAYMENT_FAILED",
      },
    });
  }

  static async markOrderAsExpired(orderId: string) {
    return prisma.order.update({
      where: { id: orderId },
      data: {
        status: "EXPIRED",
        expiredAt: new Date(),
      },
    });
  }

  static async markOrderAsCancelled(orderId: string) {
    return prisma.order.update({
      where: { id: orderId },
      data: {
        status: "CANCELLED",
        cancelledAt: new Date(),
      },
    });
  }

  static async validateOrderForPayment(orderId: string) {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        payments: true,
      },
    });

    if (!order) {
      return { valid: false, error: "Order not found" };
    }

    if (order.status !== "PENDING_PAYMENT") {
      return { valid: false, error: "Order is not pending payment" };
    }

    if (order.expiredAt && order.expiredAt < new Date()) {
      return { valid: false, error: "Order has expired" };
    }

    const hasPendingPayment = order.payments.some(p => p.status === "PENDING");
    if (hasPendingPayment) {
      return { valid: false, error: "Payment already exists for this order" };
    }

    return { valid: true };
  }
}

export const getOrderById = OrderService.getOrderById;
export const getOrderByNumber = OrderService.getOrderByNumber;
export const getOrderByOrderNumber = OrderService.getOrderByNumber;
export const getUserOrders = OrderService.getUserOrders;
export const transitionOrderStatus = OrderService.transitionOrderStatus;
export const validateOrderForPayment = OrderService.validateOrderForPayment;
export const generateOrderNumber = OrderService.generateOrderNumber;
