import { type Prisma, type UserRole } from '@prisma/client';
import type { File } from 'formidable';
import path from 'path';
import prisma from '../db';
import { resolveGcloudDestPath, uploadToBucket } from '../utils/gcloud';
import { isEmail } from './users.utils';

/**
 * Create a new user. If role is SELLER, also create a Seller profile.
 */
export const createUser = async (data: Prisma.UserCreateInput) => {
  const sellerData: Partial<Prisma.UserCreateInput> =
    data.role === 'SELLER'
      ? {
          sellerProfile: {
            create: {
              storeName: `${data.username || data.email}-store`,
              verified: false,
            },
          },
        }
      : {};

  const createdUser = await prisma.user.create({
    data: { ...data, ...sellerData },
  });

  // Omit password before returning
  const { password, ...safeUser } = createdUser;
  return safeUser;
};

/**
 * Get user by email.
 */
export const getUserByEmail = (email: string) => {
  return prisma.user.findUnique({ where: { email } });
};

/**
 * Get user by ID.
 */
export const getUserById = (id: string) => {
  return prisma.user.findUnique({ where: { id } });
};

/**
 * Get user by username.
 */
export const getUserByUsername = (username: string) => {
  return prisma.user.findUnique({ where: { username } });
};

/**
 * Get user by either email or username.
 */
export const getUserByIdentifier = (identifier: string) => {
  if (isEmail(identifier)) {
    return getUserByEmail(identifier);
  }
  return getUserByUsername(identifier);
};

/**
 * Update user by ID.
 */
export const updateUserById = (id: string, updateData: Prisma.UserUpdateInput) => {
  return prisma.user.update({
    where: { id },
    data: updateData,
  });
};

/**
 * Change a user's role (e.g., CUSTOMER → SELLER or ADMIN).
 */
export const changeUserRole = async (id: string, role: UserRole) => {
  const updatedUser = await prisma.user.update({
    where: { id },
    data: { role },
  });

  // If promoted to SELLER and no sellerProfile exists → create one
  if (role === 'SELLER') {
    const sellerExists = await prisma.seller.findUnique({ where: { id } });
    if (!sellerExists) {
      await prisma.seller.create({
        data: {
          id,
          storeName: `${updatedUser.username}-store`,
          verified: false,
        },
      });
    }
  }

  return updatedUser;
};

/**
 * Upload user profile image to Google Cloud Storage.
 */
export const uploadUserProfile = async (image: File, userId: string) => {
  const imageName = `${userId}_${image.newFilename}${path.extname(image.originalFilename || '')}`;

  const [file] = await uploadToBucket(image.filepath, {
    destination: resolveGcloudDestPath('profile', imageName),
  });

  // Optionally update the user's image URL
  await prisma.user.update({
    where: { id: userId },
    data: { image: file.publicUrl() ?? file.name },
  });

  return file;
};

/**
 * Fetch users with pagination and optional filters.
 */
export const fetchUsersWithPagination = ({
  limit = 10,
  page = 1,
  roles,
  isBannedStatus = false,
}: {
  page?: number;
  limit?: number;
  isBannedStatus?: boolean;
  roles: UserRole[];
}) => {
  return prisma.user.findMany({
    skip: (page - 1) * limit,
    take: limit,
    where: {
      role: { in: roles },
      isBanned: isBannedStatus,
    },
    orderBy: { createdAt: 'desc' },
  });
};
