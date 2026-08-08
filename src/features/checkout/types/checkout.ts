export interface CheckoutFormData {
  customerEmail: string;
  customerName: string;
  billingAddress: string;
  notes?: string;
  paymentMethod: string;
  termsAccepted: boolean;
}

export interface CheckoutSummaryItem {
  id: string;
  title: string;
  thumbnail: string | null;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface CheckoutTotals {
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
}

export interface CheckoutSummary {
  items: CheckoutSummaryItem[];
  totals: CheckoutTotals;
}
