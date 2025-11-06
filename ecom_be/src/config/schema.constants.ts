import { z } from 'zod';

export const PAGINATION_SCHEMA = z.object({
  page: z.number().int().min(1).optional(),
  limit: z.number().int().min(1).optional(),
});

export const ID_SCHEMA = z.string().regex(/^[a-fA-F0-9]{24}$/, 'Invalid ID format');
