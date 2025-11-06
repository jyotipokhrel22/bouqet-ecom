import { z } from 'zod';
import { PASSWORD_SCHEMA } from '../auth/auth.schemas';

export const USER_SEARCH_SCHEMA = z.object({
  email: z.string().email(),
});

export const USER_UPDATE_SCHEMA = z.object({
  fullname: z.string(),
  username: z.string().regex(/^[a-zA-Z0-9_]+$/),
});

export const CHANGE_PASSWORD_SCHEMA = z.object({
  currentPassword: z.string(),
  newPassword: PASSWORD_SCHEMA,
});
