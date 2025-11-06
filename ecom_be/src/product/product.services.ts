import { type Prisma } from '@prisma/client';
import prisma from '../db';
import { PRODUCT_DEFAULT_LIMIT, PRODUCT_DEFAULT_PAGE, PRODUCT_MAX_LIMIT } from './product.config';

export interface ProductListFilters {
  page?: number;
  limit?: number;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  condition?: string;
  material?: string;
  era?: string;
  search?: string;
  sortBy?: 'price' | 'createdAt' | 'name';
  sortOrder?: 'asc' | 'desc';
}

/**
 * Get all products with pagination and filters
 */
export const getProducts = async (filters: ProductListFilters) => {
  const {
    page = PRODUCT_DEFAULT_PAGE,
    limit = PRODUCT_DEFAULT_LIMIT,
    category,
    minPrice,
    maxPrice,
    condition,
    material,
    era,
    search,
    sortBy = 'createdAt',
    sortOrder = 'desc',
  } = filters;

  // Build where clause
  const where: Prisma.ProductWhereInput = {};

  if (category) {
    where.category = category;
  }

  if (condition) {
    where.condition = condition;
  }

  if (material) {
    where.material = material;
  }

  if (era) {
    where.era = era;
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    where.price = {};
    if (minPrice !== undefined) {
      where.price.gte = minPrice;
    }
    if (maxPrice !== undefined) {
      where.price.lte = maxPrice;
    }
  }

  if (search) {
    where.OR = [{ name: { contains: search } }, { description: { contains: search } }];
  }

  // Build orderBy clause
  const orderBy: Prisma.ProductOrderByWithRelationInput = {};
  if (sortBy === 'price') {
    orderBy.price = sortOrder;
  } else if (sortBy === 'name') {
    orderBy.name = sortOrder;
  } else {
    orderBy.createdAt = sortOrder;
  }

  // Calculate pagination
  const skip = (page - 1) * limit;
  const take = Math.min(limit, PRODUCT_MAX_LIMIT);

  // Fetch products and total count
  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      skip,
      take,
      orderBy,
      include: {
        seller: {
          select: {
            id: true,
            storeName: true,
            verified: true,
            user: {
              select: {
                id: true,
                username: true,
                image: true,
              },
            },
          },
        },
        reviews: {
          select: {
            id: true,
            rating: true,
            comment: true,
          },
        },
      },
    }),
    prisma.product.count({ where }),
  ]);

  // Calculate pagination metadata
  const totalPages = Math.ceil(total / take);
  const hasNextPage = page < totalPages;
  const hasPrevPage = page > 1;

  return {
    products,
    pagination: {
      page,
      limit: take,
      total,
      totalPages,
      hasNextPage,
      hasPrevPage,
    },
  };
};

/**
 * Get product by ID
 */
export const getProductById = (productId: string) => {
  return prisma.product.findUnique({
    where: { id: productId },
    include: {
      seller: {
        select: {
          id: true,
          storeName: true,
          verified: true,
          contactNumber: true,
          user: {
            select: {
              id: true,
              username: true,
              fullname: true,
              image: true,
            },
          },
        },
      },
      reviews: {
        include: {
          user: {
            select: {
              id: true,
              username: true,
              fullname: true,
              image: true,
            },
          },
        },
        orderBy: {
          reviewDate: 'desc',
        },
      },
    },
  });
};

/**
 * Get products by category
 */
export const getProductsByCategory = async (category: string, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  const take = Math.min(limit, PRODUCT_MAX_LIMIT);

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where: { category },
      skip,
      take,
      orderBy: { createdAt: 'desc' },
      include: {
        seller: {
          select: {
            id: true,
            storeName: true,
            verified: true,
          },
        },
        reviews: {
          select: {
            id: true,
            rating: true,
            comment: true,
          },
        },
      },
    }),
    prisma.product.count({ where: { category } }),
  ]);

  return {
    products,
    pagination: {
      page,
      limit: take,
      total,
      totalPages: Math.ceil(total / take),
    },
  };
};

/**
 * Get distinct categories
 */
export const getCategories = () => {
  return prisma.product.findMany({
    select: {
      category: true,
    },
    distinct: ['category'],
  });
};

/**
 * Get distinct values for filters
 */
export const getFilterOptions = async () => {
  const [conditions, materials, eras] = await Promise.all([
    prisma.product.findMany({
      select: { condition: true },
      distinct: ['condition'],
    }),
    prisma.product.findMany({
      select: { material: true },
      distinct: ['material'],
      where: { material: { not: null } },
    }),
    prisma.product.findMany({
      select: { era: true },
      distinct: ['era'],
      where: { era: { not: null } },
    }),
  ]);

  return {
    conditions: conditions.map((c) => c.condition),
    materials: materials.map((m) => m.material).filter(Boolean),
    eras: eras.map((e) => e.era).filter(Boolean),
  };
};
