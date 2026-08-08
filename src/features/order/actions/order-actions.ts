"use server";

import { auth } from "@/auth";
import { getUserOrders, getOrderById } from "../services/order-service";

export async function getUserOrdersAction() {
  const session = await auth();

  if (!session?.user?.id) {
    return { success: false, error: "Unauthorized", orders: [] };
  }

  try {
    const orders = await getUserOrders(session.user.id);
    return { success: true, error: null, orders };
  } catch {
    return { success: false, error: "Failed to load orders", orders: [] };
  }
}

export async function getOrderByIdAction(orderId: string) {
  const session = await auth();

  if (!session?.user?.id) {
    return { success: false, error: "Unauthorized", order: null };
  }

  try {
    const order = await getOrderById(orderId);

    if (!order || order.userId !== session.user.id) {
      return { success: false, error: "Order not found", order: null };
    }

    return { success: true, error: null, order };
  } catch {
    return { success: false, error: "Failed to load order", order: null };
  }
}
