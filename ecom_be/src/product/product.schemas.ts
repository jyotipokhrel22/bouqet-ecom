import { z } from 'zod';

export const PRODUCT_LIST_QUERY_SCHEMA = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  category: z.string().optional(),
  minPrice: z.string().optional(),
  maxPrice: z.string().optional(),
  condition: z.string().optional(),
  material: z.string().optional(),
  era: z.string().optional(),
  search: z.string().optional(),
  sortBy: z.enum(['price', 'createdAt', 'name']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

export const PRODUCT_DETAIL_QUERY_SCHEMA = z.object({
  productId: z.string().min(1),
});
