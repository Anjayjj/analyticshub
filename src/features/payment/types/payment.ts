export type PaymentProviderType = "MIDTRANS" | "XENDIT" | "MANUAL";

export type PaymentStatus =
  | "PENDING"
  | "PROCESSING"
  | "SUCCESS"
  | "FAILED"
  | "EXPIRED"
  | "CANCELLED"
  | "REFUNDED";

export type CreatePaymentParams = {
  orderId: string;
  amount: string;
  currency: string;
  provider: PaymentProviderType;
  paymentMethod?: string;
  metadata?: Record<string, unknown>;
};

export type PaymentResult = {
  success: boolean;
  paymentId?: string;
  redirectUrl?: string;
  error?: string;
};

export type WebhookPayload = {
  provider: PaymentProviderType;
  eventId: string;
  eventType: string;
  payload: Record<string, unknown>;
  signature: string;
};
