import { PaymentProvider, type CreatePaymentParams, type PaymentResult, type WebhookPayload } from "../abstract/payment-provider";

export class ManualPaymentProvider extends PaymentProvider {
  async createPayment(params: CreatePaymentParams): Promise<PaymentResult> {
    return {
      success: true,
      paymentId: `manual_${params.orderId}`,
      redirectUrl: undefined,
    };
  }

  async getPaymentStatus(providerPaymentId: string): Promise<PaymentResult> {
    return {
      success: true,
      paymentId: providerPaymentId,
    };
  }

  async verifyWebhook(_payload: unknown, _signature: string): Promise<boolean> {
    return true;
  }

  async parseWebhookPayload(payload: unknown): Promise<WebhookPayload> {
    return {
      provider: "MANUAL",
      eventId: `manual_${Date.now()}`,
      eventType: "manual",
      payload: payload as Record<string, unknown>,
      signature: "",
    };
  }

  async handleWebhook(_payload: WebhookPayload): Promise<{success: boolean; status?: string}> {
    return { success: true };
  }
}
