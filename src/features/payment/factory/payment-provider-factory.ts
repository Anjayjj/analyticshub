import { PaymentProvider } from "../abstract/payment-provider";
import { MidtransProvider } from "../providers/midtrans-provider";
import { XenditProvider } from "../providers/xendit-provider";
import { ManualPaymentProvider } from "../providers/manual-payment-provider";

export function getPaymentProvider(provider: string): PaymentProvider {
  switch (provider) {
    case "MANUAL":
      return new ManualPaymentProvider();
    case "MIDTRANS":
      return new MidtransProvider();
    case "XENDIT":
      return new XenditProvider();
    default:
      throw new Error(`Unsupported payment provider: ${provider}`);
  }
}
