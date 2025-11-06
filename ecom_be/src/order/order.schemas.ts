import { z } from 'zod';

const ORDER_ITEM_SCHEMA = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1).default(1),
  note: z.string().max(500).optional(),
});

const SHIPPING_ADDRESS_SCHEMA = z.object({
  street: z.string().min(1),
  city: z.string().min(1),
  state: z.string().min(1),
  country: z.string().min(1),
  zipCode: z.string().min(1),
});

const PLACE_ORDER_SINGLE_SCHEMA = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1).default(1),
  note: z.string().max(500).optional(),
  address: SHIPPING_ADDRESS_SCHEMA,
});

const PLACE_ORDER_MULTI_SCHEMA = z.object({
  type: z.string().min(1),
  items: z.array(ORDER_ITEM_SCHEMA).min(1),
  address: SHIPPING_ADDRESS_SCHEMA,
});

export const PLACE_ORDER_SCHEMA = z.union([PLACE_ORDER_SINGLE_SCHEMA, PLACE_ORDER_MULTI_SCHEMA]);

export const ORDER_PARAM_SCHEMA = z.object({
  orderId: z.string().min(1),
});
