import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/config/db";
import { CheckoutForm } from "@/features/checkout/components/checkout-form";
import type { CheckoutSummary } from "@/features/checkout/types/checkout";
import { ROUTES } from "@/constants";

export default async function CheckoutPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect(ROUTES.LOGIN);
  }

  const cart = await prisma.cart.findUnique({
    where: { userId: session.user.id },
    include: {
      items: {
        include: {
          product: {
            select: {
              id: true,
              title: true,
              slug: true,
              price: true,
              currency: true,
              thumbnail: true,
            },
          },
        },
      },
    },
  });

  if (!cart || cart.items.length === 0) {
    redirect(ROUTES.PRODUCTS);
  }

  const subtotal = cart.items.reduce((sum, item) => {
    return sum + Number(item.product.price) * item.quantity;
  }, 0);

  const summary: CheckoutSummary = {
    items: cart.items.map((item) => ({
      id: item.id,
      title: item.product.title,
      thumbnail: item.product.thumbnail,
      quantity: item.quantity,
      unitPrice: Number(item.product.price),
      subtotal: Number(item.product.price) * item.quantity,
    })),
    totals: {
      subtotal,
      discount: 0,
      tax: 0,
      total: subtotal,
    },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-heading text-3xl font-bold mb-8">Checkout</h1>
      <CheckoutForm summary={summary} />
    </div>
  );
}
