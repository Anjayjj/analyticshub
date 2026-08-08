import { describe, it, expect } from "vitest";
import crypto from "crypto";

function verifyMidtransSignature(payload: Record<string, unknown>, signature: string, serverKey: string): boolean {
  const orderId = payload.order_id as string;
  const statusCode = payload.status_code as string;
  const grossAmount = payload.gross_amount as string;

  const expectedSignature = crypto
    .createHash("sha512")
    .update(`${orderId}${statusCode}${grossAmount}${serverKey}`)
    .digest("hex");

  return signature === expectedSignature;
}

describe("Midtrans webhook signature verification", () => {
  const serverKey = "test-server-key";
  const payload = {
    order_id: "ORD-123",
    status_code: "200",
    gross_amount: "10000",
    transaction_status: "settlement",
    transaction_id: "txn-123",
    signature_key: "test-signature",
  };

  it("returns true for valid signature", () => {
    const expectedSig = crypto
      .createHash("sha512")
      .update(`${payload.order_id}${payload.status_code}${payload.gross_amount}${serverKey}`)
      .digest("hex");

    expect(verifyMidtransSignature(payload, expectedSig, serverKey)).toBe(true);
  });

  it("returns false for invalid signature", () => {
    expect(verifyMidtransSignature(payload, "invalid-signature", serverKey)).toBe(false);
  });

  it("returns false for tampered payload", () => {
    const tamperedPayload = { ...payload, order_id: "ORD-999" };
    const expectedSig = crypto
      .createHash("sha512")
      .update(`${tamperedPayload.order_id}${tamperedPayload.status_code}${tamperedPayload.gross_amount}${serverKey}`)
      .digest("hex");

    expect(verifyMidtransSignature(tamperedPayload, expectedSig, serverKey)).toBe(true);
    expect(verifyMidtransSignature(payload, expectedSig, serverKey)).toBe(false);
  });
});
