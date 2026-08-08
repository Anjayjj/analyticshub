"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { CheckoutSummary } from "./checkout-summary";
import { checkoutFormSchema } from "@/features/checkout/schemas/checkout";
import type { CheckoutSummary as CheckoutSummaryType } from "@/features/checkout/types/checkout";
import { createOrderFromCart } from "@/features/cart/actions/cart-actions";
import { Loader2, AlertCircle } from "lucide-react";

interface CheckoutFormProps {
  summary: CheckoutSummaryType;
}

export function CheckoutForm({ summary }: CheckoutFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const handleSubmit = (formData: FormData) => {
    setError(null);

    const data = {
      customerEmail: formData.get("customerEmail") as string,
      customerName: formData.get("customerName") as string,
      billingAddress: formData.get("billingAddress") as string,
      notes: formData.get("notes") as string,
      paymentMethod: formData.get("paymentMethod") as string,
      termsAccepted,
    };

    const validation = checkoutFormSchema.safeParse(data);

    if (!validation.success) {
      setError(validation.error.errors[0]?.message || "Invalid form data");
      return;
    }

    startTransition(async () => {
      const result = await createOrderFromCart(validation.data);

      if (result.success && result.orderId) {
        router.push(`/checkout/pending?orderId=${result.orderId}`);
      } else {
        setError(result.error || "Failed to create order");
      }
    });
  };

  return (
    <form action={handleSubmit} className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <Card className="p-6">
          <h2 className="font-heading text-lg font-medium mb-4">Contact Information</h2>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="customerEmail">Email</Label>
              <Input id="customerEmail" name="customerEmail" type="email" placeholder="you@example.com" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="customerName">Full Name</Label>
              <Input id="customerName" name="customerName" placeholder="John Doe" required />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-heading text-lg font-medium mb-4">Billing Address</h2>
          <div className="grid gap-2">
            <Label htmlFor="billingAddress">Address</Label>
            <Textarea id="billingAddress" name="billingAddress" placeholder="Street, City, State, ZIP" required />
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-heading text-lg font-medium mb-4">Payment Method</h2>
          <div className="grid gap-2">
            <Label htmlFor="paymentMethod">Payment Method</Label>
            <Select name="paymentMethod" required>
              <SelectTrigger>
                <SelectValue placeholder="Select payment method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="credit_card">Credit Card</SelectItem>
                <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                <SelectItem value="midtrans">Midtrans</SelectItem>
                <SelectItem value="xendit">Xendit</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-heading text-lg font-medium mb-4">Additional Notes</h2>
          <div className="grid gap-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea id="notes" name="notes" placeholder="Any special instructions..." />
          </div>
        </Card>

        <div className="flex items-start gap-2">
          <Checkbox
            id="termsAccepted"
            checked={termsAccepted}
            onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
          />
          <Label htmlFor="termsAccepted" className="text-sm text-muted-foreground">
            I agree to the Terms of Service and Privacy Policy
          </Label>
        </div>

        {error && (
          <div className="border-destructive/40 bg-destructive/10 flex items-center gap-2 rounded-lg border p-3 text-sm text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <Button type="submit" size="lg" className="w-full" disabled={isPending || !termsAccepted}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Place Order
        </Button>
      </div>

      <div className="lg:col-span-1">
        <Card className="p-6 sticky top-4">
          <CheckoutSummary summary={summary} />
        </Card>
      </div>
    </form>
  );
}
