import { describe, it, expect } from "vitest";
import { OrderStateMachine } from "@/features/order/services/order-state-machine";
import type { OrderStatus } from "@prisma/client";

describe("OrderStateMachine", () => {
  const order = { id: "order-1", status: "PENDING_PAYMENT" as OrderStatus };

  it("allows valid transitions from PENDING_PAYMENT", () => {
    expect(OrderStateMachine.canTransition(order.status, "PAYMENT_PROCESSING")).toBe(true);
    expect(OrderStateMachine.canTransition(order.status, "CANCELLED")).toBe(true);
    expect(OrderStateMachine.canTransition(order.status, "EXPIRED")).toBe(true);
  });

  it("denies invalid transitions from PENDING_PAYMENT", () => {
    expect(OrderStateMachine.canTransition(order.status, "PAID")).toBe(false);
    expect(OrderStateMachine.canTransition(order.status, "REFUNDED")).toBe(false);
  });

  it("allows valid transitions from PAYMENT_PROCESSING", () => {
    const processingOrder = { ...order, status: "PAYMENT_PROCESSING" as OrderStatus };
    expect(OrderStateMachine.canTransition(processingOrder.status, "PAID")).toBe(true);
    expect(OrderStateMachine.canTransition(processingOrder.status, "PAYMENT_FAILED")).toBe(true);
    expect(OrderStateMachine.canTransition(processingOrder.status, "EXPIRED")).toBe(true);
    expect(OrderStateMachine.canTransition(processingOrder.status, "CANCELLED")).toBe(true);
  });

  it("allows only REFUNDED from PAID", () => {
    const paidOrder = { ...order, status: "PAID" as OrderStatus };
    expect(OrderStateMachine.canTransition(paidOrder.status, "REFUNDED")).toBe(true);
    expect(OrderStateMachine.canTransition(paidOrder.status, "CANCELLED")).toBe(false);
  });

  it("allows no transitions from EXPIRED and CANCELLED", () => {
    const expiredOrder = { ...order, status: "EXPIRED" as OrderStatus };
    const cancelledOrder = { ...order, status: "CANCELLED" as OrderStatus };
    expect(OrderStateMachine.getAllowedTransitions(expiredOrder.status)).toEqual([]);
    expect(OrderStateMachine.getAllowedTransitions(cancelledOrder.status)).toEqual([]);
  });

  it("throws on invalid transition", () => {
    expect(() => OrderStateMachine.transition(order, "PAID")).toThrow(
      "Invalid status transition from PENDING_PAYMENT to PAID"
    );
  });

  it("creates history on valid transition", () => {
    const history = OrderStateMachine.transition(order, "PAYMENT_PROCESSING", "Test note");
    expect(history.orderId).toBe("order-1");
    expect(history.status).toBe("PAYMENT_PROCESSING");
    expect(history.notes).toBe("Test note");
    expect(history.createdAt).toBeInstanceOf(Date);
  });
});
