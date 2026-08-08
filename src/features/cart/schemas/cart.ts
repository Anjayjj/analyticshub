import { z } from "zod";

export const cartItemSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().min(1),
  licenseId: z.string().optional(),
});

export const cartSchema = z.object({
  items: z.array(cartItemSchema),
});
