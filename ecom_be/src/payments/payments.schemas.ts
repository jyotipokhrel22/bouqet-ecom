import { z } from 'zod';

export const ESEWA_SUCCESS_SCHEMA = z.object({
  token: z.string(),
});

export const ESEWA_INITIATE_SCHEMA = z.object({
  total_amount: z.number(),
  transaction_uuid: z.string(),
  product_code: z.string(),
});

export type ESEWA_INITIATE_SCHEMA = z.infer<typeof ESEWA_INITIATE_SCHEMA>;
