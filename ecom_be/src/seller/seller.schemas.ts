import { z } from 'zod';
import { VERIFICATION_DOCUMENT_TYPES } from './seller.config';

export const SELLER_PROFILE_UPDATE_SCHEMA = z.object({
  storeName: z.string().min(3).max(100),
  bio: z.string().max(500),
  contactNumber: z.string().regex(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/),
});

export const SELLER_LOCATION_UPDATE_SCHEMA = z.object({
  country: z.string(),
  state: z.string(),
  city: z.string(),
  geometry: z.object({
    type: z.string(),
    coordinates: z.array(z.number()),
  }),
});

export const UPLOAD_DOCUMENT_SCHEMA = z.object({
  type: z.enum(VERIFICATION_DOCUMENT_TYPES as [string, ...string[]]),
});

export const CREATE_PRODUCT_SCHEMA = z.object({
  name: z.string().min(3).max(200),
  description: z.string().min(10).max(2000),
  category: z.string(),
  price: z.string(),
  currency: z.string().default('RS'),
  quantity: z.string(),
  condition: z.string(),
  material: z.string(),
  era: z.string(),
});

export const UPDATE_PRODUCT_SCHEMA = z.object({
  name: z.string().min(3).max(200),
  description: z.string().min(10).max(2000),
  category: z.string(),
  price: z.number().positive(),
  currency: z.string(),
  quantity: z.number().positive().min(1),
  condition: z.string(),
  material: z.string(),
  era: z.string(),
});
