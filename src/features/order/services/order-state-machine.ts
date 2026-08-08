import { ORDER_STATUSES, ORDER_STATUS_TRANSITIONS } from "../constants/order";
import type { OrderStatus } from "@prisma/client";

export interface OrderStatusHistory {
  id: string;
  orderId: string;
  status: OrderStatus;
  notes?: string;
  createdAt: Date;
  order?: any;
}

export interface Order {
  id: string;
  status: OrderStatus;
}

export class OrderStateMachine {
  static canTransition(currentStatus: OrderStatus, nextStatus: OrderStatus): boolean {
    const allowed = ORDER_STATUS_TRANSITIONS[currentStatus] || [];
    return allowed.includes(nextStatus as OrderStatus);
  }

  static getAllowedTransitions(currentStatus: OrderStatus): OrderStatus[] {
    return (ORDER_STATUS_TRANSITIONS[currentStatus] || []) as OrderStatus[];
  }

  static transition(order: Order, nextStatus: OrderStatus, notes?: string): OrderStatusHistory {
    if (!this.canTransition(order.status, nextStatus)) {
      throw new Error(
        `Invalid status transition from ${order.status} to ${nextStatus}`
      );
    }

    const history: OrderStatusHistory = {
      id: crypto.randomUUID(),
      orderId: order.id,
      status: nextStatus,
      notes,
      createdAt: new Date(),
      order: order as any,
    };

    return history;
  }
}
