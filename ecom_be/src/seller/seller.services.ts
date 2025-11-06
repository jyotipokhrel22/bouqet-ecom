import { type Prisma, type VerificationDocumentType } from '@prisma/client';
import type { File } from 'formidable';
import path from 'path';
import prisma from '../db';
import { resolveGcloudDestPath, uploadToBucket } from '../utils/gcloud';
import { MAX_DOCUMENTS_PER_TYPE } from './seller.config';

/**
 * Get seller profile by user ID
 */
export const getSellerByUserId = (userId: string) => {
  return prisma.seller.findUnique({
    where: { id: userId },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          username: true,
          fullname: true,
          image: true,
          role: true,
          createdAt: true,
        },
      },
      documents: true,
      products: {
        take: 10,
        orderBy: { createdAt: 'desc' },
      },
    },
  });
};

/**
 * Update seller profile
 */
export const updateSellerProfile = (sellerId: string, updateData: Prisma.SellerUpdateInput) => {
  return prisma.seller.update({
    where: { id: sellerId },
    data: updateData,
    include: {
      user: {
        select: {
          id: true,
          email: true,
          username: true,
          fullname: true,
          image: true,
          role: true,
        },
      },
    },
  });
};

/**
 * Upload verification document
 */
export const uploadVerificationDocument = async (document: File, sellerId: string, type: VerificationDocumentType) => {
  // Check if seller already has max documents of this type
  const existingDocs = await prisma.verificationDocument.count({
    where: {
      sellerId,
      type,
    },
  });

  if (existingDocs >= MAX_DOCUMENTS_PER_TYPE) {
    throw new Error(`Maximum ${MAX_DOCUMENTS_PER_TYPE} documents of type ${type} allowed`);
  }

  const fileName = `${sellerId}_${type}_${Date.now()}${path.extname(document.originalFilename || '')}`;

  const [file] = await uploadToBucket(document.filepath, {
    destination: resolveGcloudDestPath('seller-documents', fileName),
  });

  const documentUrl = file.publicUrl() ?? file.name;

  const createdDoc = await prisma.verificationDocument.create({
    data: {
      type,
      fileUrl: documentUrl,
      sellerId,
    },
  });

  return createdDoc;
};

/**
 * Get all verification documents for a seller
 */
export const getSellerDocuments = (sellerId: string) => {
  return prisma.verificationDocument.findMany({
    where: { sellerId },
    orderBy: { createdAt: 'desc' },
  });
};

/**
 * Delete verification document
 */
export const deleteVerificationDocument = async (documentId: string, sellerId: string) => {
  const document = await prisma.verificationDocument.findFirst({
    where: {
      id: documentId,
      sellerId,
    },
  });

  if (!document) {
    throw new Error('Document not found');
  }

  await prisma.verificationDocument.delete({
    where: { id: documentId },
  });

  return document;
};

/**
 * Create a new product
 */
export const createProduct = (sellerId: string, productData: Prisma.ProductCreateInput) => {
  return prisma.product.create({
    data: {
      ...productData,
      seller: {
        connect: { id: sellerId },
      },
    },
  });
};

/**
 * Get all products for a seller
 */
export const getSellerProducts = (sellerId: string, page = 1, limit = 10) => {
  return prisma.product.findMany({
    where: { sellerId },
    skip: (page - 1) * limit,
    take: limit,
    orderBy: { createdAt: 'desc' },
    include: {
      reviews: {
        select: {
          id: true,
          rating: true,
          comment: true,
        },
      },
    },
  });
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
        },
      },
      reviews: {
        include: {
          user: {
            select: {
              id: true,
              username: true,
              image: true,
            },
          },
        },
      },
    },
  });
};

/**
 * Update product
 */
export const updateProduct = (productId: string, sellerId: string, updateData: Prisma.ProductUpdateInput) => {
  return prisma.product.update({
    where: {
      id: productId,
      sellerId, // Ensure seller owns the product
    },
    data: updateData,
  });
};

/**
 * Delete product
 */
export const deleteProduct = (productId: string, sellerId: string) => {
  return prisma.product.delete({
    where: {
      id: productId,
      sellerId, // Ensure seller owns the product
    },
  });
};

/**
 * Get seller statistics
 */
export const getSellerStats = async (sellerId: string) => {
  const [productCount, orderCount, totalRevenue] = await Promise.all([
    prisma.product.count({ where: { sellerId } }),
    prisma.orderItem.count({
      where: {
        product: {
          sellerId,
        },
      },
    }),
    prisma.orderItem.aggregate({
      where: {
        product: {
          sellerId,
        },
      },
      _sum: {
        price: true,
      },
    }),
  ]);

  return {
    productCount,
    orderCount,
    totalRevenue: totalRevenue._sum ? totalRevenue._sum.price : 0,
  };
};
