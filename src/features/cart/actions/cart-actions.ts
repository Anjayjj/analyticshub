"use server";

import { prisma } from "@/config/db";
import { auth } from "@/auth";
import { CartService } from "../services/cart-service";
import { generateOrderNumber, calculateTotals } from "@/features/order/services/payment-service";
import { revalidatePath } from "next/cache";

export async function getCartAction() {
  const session = await auth();

  if (!session?.user?.id) {
    return { success: false, error: "Unauthorized", cart: null };
  }

  try {
    const cart = await CartService.getCart(session.user.id);
    return { success: true, error: null, cart };
  } catch {
    return { success: false, error: "Failed to load cart", cart: null };
  }
}

export async function createOrderFromCart(formData: {
  customerEmail: string;
  customerName: string;
  billingAddress: string;
  notes?: string;
  paymentMethod: string;
}) {
  "use server";

  const session = await auth();

  if (!session?.user?.id) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    const cart = await CartService.getCart(session.user.id);

    if (!cart || !cart.items || cart.items.length === 0) {
      return { success: false, error: "Cart is empty" };
    }

    const subtotal = cart.items.reduce((sum: number, item: any) => {
      return sum + Number(item.product.price) * item.quantity;
    }, 0);

    const { total } = calculateTotals(subtotal, 0, 0);
    const orderNumber = generateOrderNumber();

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: session.user.id,
        currency: "USD",
        subtotal,
        discount: 0,
        tax: 0,
        total,
        customerEmail: formData.customerEmail,
        customerName: formData.customerName,
        billingAddress: formData.billingAddress ? { address: formData.billingAddress } as any : undefined,
        notes: formData.notes || undefined,
        items: {
          create: cart.items.map((item: any) => ({
            productId: item.product.id,
            productTitleSnapshot: item.product.title,
            productSlugSnapshot: item.product.slug,
            unitPrice: item.product.price,
            quantity: item.quantity,
            subtotal: Number(item.product.price) * item.quantity,
          })),
        },
      },
      include: {
        items: true,
      },
    });

    await prisma.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    revalidatePath("/checkout");
    revalidatePath("/dashboard/orders");

    return { success: true, orderId: order.id, orderNumber: order.orderNumber };
  } catch {
    return { success: false, error: "Failed to create order" };
  }
}
