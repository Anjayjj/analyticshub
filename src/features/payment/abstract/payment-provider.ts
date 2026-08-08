import type { PaymentProviderType, PaymentResult, WebhookPayload } from "@/features/payment/types/payment";

export type { PaymentResult, WebhookPayload } from "@/features/payment/types/payment";

export type CreatePaymentParams = {
  orderId: string;
  amount: string;
  currency: string;
  provider: PaymentProviderType;
  paymentMethod?: string;
  metadata?: Record<string, unknown>;
};

export abstract class PaymentProvider {
  abstract createPayment(params: CreatePaymentParams): Promise<PaymentResult>;
  abstract getPaymentStatus(providerPaymentId: string): Promise<PaymentResult>;
  abstract verifyWebhook(payload: unknown, signature: string): Promise<boolean>;
  abstract parseWebhookPayload(payload: unknown): Promise<WebhookPayload>;
  abstract handleWebhook(payload: WebhookPayload): Promise<{success: boolean; status?: string}>;
}
