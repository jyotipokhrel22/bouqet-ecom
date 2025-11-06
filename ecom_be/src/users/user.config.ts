import type { UserRole } from '@prisma/client';

export const USER_PROFILE_IMAGE_FOLDER = 'profiles';
export const USER_ROLES: UserRole[] = ['CUSTOMER', 'SELLER', 'ADMIN'];
export const FE_CONTROLLED_USER_ROLES = ['SELLER', 'CUSTOMER'] as const;
