import { z } from 'zod';

export const ADD_TO_CART_SCHEMA = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1).default(1),
});

export const UPDATE_CART_ITEM_SCHEMA = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1),
});

export const CART_ITEM_PARAM_SCHEMA = z.object({
  productId: z.string().min(1),
});


