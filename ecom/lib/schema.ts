import z from 'zod';

export const FE_CONTROLLED_USER_ROLES = ['SELLER', 'CUSTOMER'] as const;

export const PASSWORD_SCHEMA = z
  .string()
  .min(6)
  .max(256)
  .regex(
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d]).*$/,
    'Password must include at least one letter, one number, and one symbol'
  );

export const SIGNUP_SCHEMA = z.object({
  email: z.string().email(),
  username: z
    .string()
    .min(3)
    .max(16)
    .regex(
      /^[a-zA-Z][a-zA-Z0-9_]*$/,
      'Username must start with a letter and contain only letters, numbers, and underscores.'
    ),
  password: PASSWORD_SCHEMA,
  role: z.enum(FE_CONTROLLED_USER_ROLES),
});

export const LOGIN_SCHEMA = z.object({
  identifier: z.string(),
  password: z.string(),
});

export const CREATE_PRODUCT_SCHEMA = z.object({
  name: z.string().min(3).max(200),
  description: z.string().min(10).max(2000),
  category: z.string(),
  price: z.number().positive(),
  currency: z.string().default('RS'),
  quantity: z.number().int().positive().min(1).default(1),
  condition: z.string(),
  material: z.string(),
  era: z.string(),
  images: z.string().array(),
});

export const PRODUCT_SCHEMA = CREATE_PRODUCT_SCHEMA.extend({
  id: z.string().uuid(),
  createdAt: z.string(),
});

// ---------------------
// Exporting TypeScript types
// ---------------------

export type SignupFormValues = z.infer<typeof SIGNUP_SCHEMA>;
export type LoginFormValues = z.infer<typeof LOGIN_SCHEMA>;
export type PasswordValue = z.infer<typeof PASSWORD_SCHEMA>;
export type UserRole = (typeof FE_CONTROLLED_USER_ROLES)[number];
export type AddProductValue = z.infer<typeof CREATE_PRODUCT_SCHEMA>;
export type ProductValue = z.infer<typeof PRODUCT_SCHEMA>;
