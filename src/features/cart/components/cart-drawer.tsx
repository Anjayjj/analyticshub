"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { CartSummary } from "./cart-summary";
import { getCartAction } from "@/features/cart/actions/cart-actions";
import type { CartWithItems } from "@/features/cart/types/cart";
import { ShoppingBag, Plus, Minus, Trash2 } from "lucide-react";

export function CartDrawer({ trigger }: { trigger?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [cart, setCart] = useState<CartWithItems | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (open) {
      setLoading(true);
      getCartAction().then((result) => {
        setCart(result.cart as CartWithItems | null);
        setLoading(false);
      });
    }
  }, [open]);

  const isEmpty = !loading && (!cart || cart.items.length === 0);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {trigger || (
        <Button variant="ghost" size="icon" onClick={() => setOpen(true)}>
          <ShoppingBag className="h-5 w-5" />
        </Button>
      )}
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Shopping Cart</SheetTitle>
        </SheetHeader>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto py-4">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <p className="text-muted-foreground text-sm">Loading cart...</p>
            </div>
          ) : isEmpty ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <ShoppingBag className="text-muted-foreground mb-3 h-12 w-12" />
              <p className="font-medium">Your cart is empty</p>
              <p className="text-muted-foreground mt-1 text-sm">
                Add products to get started.
              </p>
              <Link href="/products">
                <Button className="mt-4">Browse Products</Button>
              </Link>
            </div>
          ) : (
            cart && cart.items.map((item) => (
              <div key={item.id} className="flex gap-3">
                <div className="bg-muted relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                  {item.product.thumbnail ? (
                    <Image
                      src={item.product.thumbnail}
                      alt={item.product.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <ShoppingBag className="text-muted-foreground h-6 w-6" />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="line-clamp-1 text-sm font-medium">{item.product.title}</p>
                      <p className="text-muted-foreground text-xs">
                        ${Number(item.product.price).toFixed(2)}
                      </p>
                    </div>
                    <Button variant="ghost" size="icon-sm" className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Button variant="outline" size="icon-xs">
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <Button variant="outline" size="icon-xs">
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="text-sm font-medium">
                      ${(Number(item.product.price) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {!isEmpty && cart && (
          <SheetFooter>
            <CartSummary cart={cart} />
            <Link href="/checkout" onClick={() => setOpen(false)}>
              <Button className="w-full">Checkout</Button>
            </Link>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
