import { z } from "zod";

export const checkoutFormSchema = z.object({
  customerEmail: z.string().email("Invalid email address"),
  customerName: z.string().min(2, "Name is required"),
  billingAddress: z.string().min(5, "Billing address is required"),
  notes: z.string().optional(),
  paymentMethod: z.string().min(1, "Payment method is required"),
  termsAccepted: z.boolean().refine((val) => val === true, "You must accept the terms"),
});

export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;
