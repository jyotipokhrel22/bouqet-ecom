import { z } from 'zod';
import { ID_SCHEMA } from '../config/schema.constants';
import { USER_ROLES } from '../users/user.config';

export const USER_LIST_FETCH_SCHEMA = z.object({
  isBanned: z.boolean().optional(),
  roles: z
    .array(z.enum(USER_ROLES as [string, ...string[]]))
    .max(USER_ROLES.length)
    .optional(),
});

export const PENDING_GUIDE_FETCH_SCHEMA = z.object({
  page: z.number().int().optional(),
  limit: z.number().int().optional(),
});

export const GUIDE_PROFILE_REJECT_SCHEMA = z.object({
  guideId: ID_SCHEMA,
  remarks: z.string().min(8).max(256),
});

export const GUIDE_PROFILE_ACCEPT_SCHEMA = z.object({
  guideId: ID_SCHEMA,
});

export const USER_ALTER_BAN_SCHEMA = z.object({
  userId: ID_SCHEMA,
});
