import { PaymentProvider, type CreatePaymentParams, type PaymentResult, type WebhookPayload } from "../abstract/payment-provider";
import { env } from "@/config/env";
import crypto from "crypto";

export class MidtransProvider extends PaymentProvider {
  private readonly serverKey: string;
  private readonly clientKey: string;
  private readonly baseUrl: string;

  constructor() {
    super();
    this.serverKey = env.MIDTRANS_SERVER_KEY;
    this.clientKey = env.MIDTRANS_CLIENT_KEY;
    this.baseUrl = env.NODE_ENV === "production"
      ? "https://api.midtrans.com"
      : "https://api.sandbox.midtrans.com";
  }

  async createPayment(params: CreatePaymentParams): Promise<PaymentResult> {
    const auth = Buffer.from(`${this.serverKey}:`).toString("base64");

    const body = {
      transaction_details: {
        order_id: params.orderId,
        gross_amount: Math.round(Number(params.amount)),
      },
      customer_details: {
        email: params.metadata?.email as string | undefined,
        first_name: params.metadata?.name as string | undefined,
      },
      enabled_payments: ["credit_card", "bank_transfer", "gopay", "shopeepay", "qris"],
    };

    const response = await fetch(`${this.baseUrl}/snap/v1/transactions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.text();
      return {
        success: false,
        error: `Midtrans error: ${response.status} - ${error}`,
      };
    }

    const data = await response.json();

    return {
      success: true,
      paymentId: data.order_id,
      redirectUrl: data.redirect_url,
    };
  }

  async getPaymentStatus(providerPaymentId: string): Promise<PaymentResult> {
    const auth = Buffer.from(`${this.serverKey}:`).toString("base64");

    const response = await fetch(`${this.baseUrl}/v2/${providerPaymentId}/status`, {
      method: "GET",
      headers: {
        Authorization: `Basic ${auth}`,
      },
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Midtrans status check failed: ${response.status}`,
      };
    }

    const data = await response.json();

    return {
      success: true,
      paymentId: data.order_id,
    };
  }

  async verifyWebhook(payload: unknown, signature: string): Promise<boolean> {
    const notification = payload as Record<string, unknown>;
    const orderId = notification.order_id as string;
    const statusCode = notification.status_code as string;
    const grossAmount = notification.gross_amount as string;

    const expectedSignature = crypto
      .createHash("sha512")
      .update(`${orderId}${statusCode}${grossAmount}${this.serverKey}`)
      .digest("hex");

    return signature === expectedSignature;
  }

  async parseWebhookPayload(payload: unknown): Promise<WebhookPayload> {
    const notification = payload as Record<string, unknown>;

    return {
      provider: "MIDTRANS",
      eventId: `${notification.transaction_id}`,
      eventType: notification.transaction_status as string,
      payload: notification as Record<string, unknown>,
      signature: notification.signature_key as string,
    };
  }

  async handleWebhook(payload: WebhookPayload): Promise<{success: boolean; status?: string}> {
    const isValid = await this.verifyWebhook(payload.payload, payload.signature);
    if (!isValid) {
      return { success: false, status: "INVALID_SIGNATURE" };
    }

    return {
      success: true,
      status: payload.eventType,
    };
  }

  async refundPayment(providerPaymentId: string, amount?: number): Promise<PaymentResult> {
    const auth = Buffer.from(`${this.serverKey}:`).toString("base64");

    const body = amount ? { refund_amount: Math.round(amount) } : {};

    const response = await fetch(`${this.baseUrl}/v2/${providerPaymentId}/refund`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Midtrans refund failed: ${response.status}`,
      };
    }

    const data = await response.json();

    return {
      success: true,
      paymentId: data.order_id,
    };
  }

  async cancelPayment(providerPaymentId: string): Promise<PaymentResult> {
    const auth = Buffer.from(`${this.serverKey}:`).toString("base64");

    const response = await fetch(`${this.baseUrl}/v2/${providerPaymentId}/cancel`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
      },
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Midtrans cancel failed: ${response.status}`,
      };
    }

    const data = await response.json();

    return {
      success: true,
      paymentId: data.order_id,
    };
  }
}
