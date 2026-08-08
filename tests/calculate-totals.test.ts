import { describe, it, expect } from "vitest";
import { calculateTotals } from "@/features/order/services/payment-service";

describe("calculateTotals", () => {
  it("calculates total with no discount or tax", () => {
    const result = calculateTotals(100, 0, 0);
    expect(result.total).toBe(100);
  });

  it("applies discount correctly", () => {
    const result = calculateTotals(100, 10, 0);
    expect(result.total).toBe(90);
  });

  it("applies tax correctly", () => {
    const result = calculateTotals(100, 0, 10);
    expect(result.total).toBe(110);
  });

  it("applies both discount and tax", () => {
    const result = calculateTotals(100, 10, 10);
    expect(result.total).toBe(100);
  });

  it("never returns negative total", () => {
    const result = calculateTotals(10, 20, 0);
    expect(result.total).toBe(0);
  });
});
