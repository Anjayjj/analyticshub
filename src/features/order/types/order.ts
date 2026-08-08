import type { Order, OrderItem, OrderStatusHistory, Payment, Invoice } from "@prisma/client";

export type OrderWithItems = Order & {
  items: OrderItem[];
  payments: Payment[];
  invoices: Invoice[];
  histories: OrderStatusHistory[];
};

export type OrderStatusHistoryWithOrder = OrderStatusHistory & {
  order: Order;
};
