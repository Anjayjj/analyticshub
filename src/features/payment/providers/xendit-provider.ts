import { PaymentProvider, type CreatePaymentParams, type PaymentResult, type WebhookPayload } from "../abstract/payment-provider";
import { env } from "@/config/env";

export class XenditProvider extends PaymentProvider {
  private readonly secretKey: string;
  private readonly baseUrl: string;

  constructor() {
    super();
    this.secretKey = env.XENDIT_SECRET_KEY;
    this.baseUrl = "https://api.xendit.co";
  }

  async createPayment(params: CreatePaymentParams): Promise<PaymentResult> {
    const auth = Buffer.from(`${this.secretKey}:`).toString("base64");

    const body = {
      external_id: params.orderId,
      amount: Number(params.amount),
      currency: params.currency || "IDR",
      payer_email: params.metadata?.email as string | undefined,
      description: `Order ${params.orderId}`,
      success_redirect_url: `${env.NEXT_PUBLIC_APP_URL}/checkout/success?orderId=${params.orderId}`,
      failure_redirect_url: `${env.NEXT_PUBLIC_APP_URL}/checkout/failed?orderId=${params.orderId}`,
    };

    const response = await fetch(`${this.baseUrl}/invoices`, {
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
        error: `Xendit error: ${response.status} - ${error}`,
      };
    }

    const data = await response.json();

    return {
      success: true,
      paymentId: data.id,
      redirectUrl: data.invoice_url,
    };
  }

  async getPaymentStatus(providerPaymentId: string): Promise<PaymentResult> {
    const auth = Buffer.from(`${this.secretKey}:`).toString("base64");

    const response = await fetch(`${this.baseUrl}/invoices/${providerPaymentId}`, {
      method: "GET",
      headers: {
        Authorization: `Basic ${auth}`,
      },
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Xendit status check failed: ${response.status}`,
      };
    }

    const data = await response.json();

    return {
      success: true,
      paymentId: data.id,
    };
  }

  async verifyWebhook(payload: unknown, signature: string): Promise<boolean> {
    const webhookPayload = payload as Record<string, unknown>;
    const callbackToken = (webhookPayload.callback_token as string) || "";

    return signature === callbackToken;
  }

  async parseWebhookPayload(payload: unknown): Promise<WebhookPayload> {
    const webhookPayload = payload as Record<string, unknown>;

    return {
      provider: "XENDIT",
      eventId: `${webhookPayload.id}`,
      eventType: webhookPayload.status as string,
      payload: webhookPayload as Record<string, unknown>,
      signature: webhookPayload.callback_token as string,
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
    const auth = Buffer.from(`${this.secretKey}:`).toString("base64");

    const body = amount ? { amount } : {};

    const response = await fetch(`${this.baseUrl}/invoices/${providerPaymentId}/refund`, {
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
        error: `Xendit refund failed: ${response.status}`,
      };
    }

    const data = await response.json();

    return {
      success: true,
      paymentId: providerPaymentId,
    };
  }

  async cancelPayment(providerPaymentId: string): Promise<PaymentResult> {
    const auth = Buffer.from(`${this.secretKey}:`).toString("base64");

    const response = await fetch(`${this.baseUrl}/invoices/${providerPaymentId}/expire`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
      },
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Xendit cancel failed: ${response.status}`,
      };
    }

    return {
      success: true,
      paymentId: providerPaymentId,
    };
  }
}
