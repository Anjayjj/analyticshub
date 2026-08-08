import { prisma } from "@/config/db";

export class CartService {
  static async getCart(userId: string) {
    const cart = await prisma.cart.findUnique({
      where: { userId },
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
                status: true,
              },
            },
          },
        },
      },
    });

    return cart;
  }

  static async getCartByUserId(userId: string) {
    return this.getCart(userId);
  }

  static async getCartItems(userId: string) {
    const cart = await this.getCart(userId);
    return cart?.items ?? [];
  }

  static async validateCartItems(items: Array<{productId: string; quantity: number; licenseId?: string}>) {
    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        select: { id: true, status: true, deletedAt: true },
      });

      if (!product || product.deletedAt) {
        return { valid: false, error: `Product ${item.productId} not found` };
      }

      if (product.status !== "PUBLISHED") {
        return { valid: false, error: `Product ${item.productId} is not available` };
      }
    }

    return { valid: true };
  }

  static async clearCart(cartId: string): Promise<void> {
    await prisma.cartItem.deleteMany({
      where: { cartId },
    });
  }

  static async count(userId: string): Promise<number> {
    const cart = await prisma.cart.findUnique({
      where: { userId },
      select: {
        items: {
          select: { id: true },
        },
      },
    });

    return cart?.items.length ?? 0;
  }
}

export const getCart = CartService.getCart;
export const getCartByUserId = CartService.getCartByUserId;
export const getCartItems = CartService.getCartItems;
export const validateCartItems = CartService.validateCartItems;
export const clearCart = CartService.clearCart;
