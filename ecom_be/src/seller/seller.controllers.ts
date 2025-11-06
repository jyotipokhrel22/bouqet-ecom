import { Request, Response } from 'express';
import { catchAsync, catchAsyncFile } from '../utils/catchAsync';
import { sendFailureRes, sendSuccessRes } from '../utils/formatResponse';
import { StatusCodes } from 'http-status-codes';
import { File } from 'formidable';
import * as services from './seller.services';
import { isValidDocumentType } from './seller.utils';
import * as orderServices from '../order/order.services';

/**
 * Get seller profile
 */
export const sellerContGetProfile = catchAsync(async (req: Request, res: Response) => {
  const user = req.decoded!;

  if (!user.sellerId) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Seller profile not found')({});
  }

  const seller = await services.getSellerByUserId(user.id);

  if (!seller) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Seller profile not found')({});
  }

  return sendSuccessRes(StatusCodes.OK)(res, 'Seller profile retrieved successfully')(seller);
});

/**
 * Update seller profile
 */
export const sellerContUpdateProfile = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const user = req.decoded!;

  if (!user.sellerId) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Seller profile not found')({});
  }

  const updatedSeller = await services.updateSellerProfile(user.sellerId, data);

  return sendSuccessRes(StatusCodes.OK)(res, 'Seller profile updated successfully')(updatedSeller);
});

/**
 * Upload verification document
 */
export const sellerContUploadDocument = catchAsyncFile(async (req: Request, res: Response) => {
  const { type } = req.body;
  const user = req.decoded!;

  if (!user.sellerId) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Seller profile not found')({});
  }

  if (!isValidDocumentType(type)) {
    return sendFailureRes(StatusCodes.BAD_REQUEST)(res, 'Invalid document type')({});
  }

  // @ts-expect-error document doesn't exist on req
  const [document] = (req.document as File[]) || [];

  if (!document) {
    return sendFailureRes(StatusCodes.BAD_REQUEST)(res, 'Invalid document received')({});
  }

  const uploadedDoc = await services.uploadVerificationDocument(document, user.sellerId, type);

  return sendSuccessRes(StatusCodes.CREATED)(res, 'Document uploaded successfully')(uploadedDoc);
});

/**
 * Get seller documents
 */
export const sellerContGetDocuments = catchAsync(async (req: Request, res: Response) => {
  const user = req.decoded!;

  if (!user.sellerId) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Seller profile not found')({});
  }

  const documents = await services.getSellerDocuments(user.sellerId);

  return sendSuccessRes(StatusCodes.OK)(res, 'Documents retrieved successfully')(documents);
});

/**
 * Delete verification document
 */
export const sellerContDeleteDocument = catchAsync(async (req: Request, res: Response) => {
  const { documentId } = req.params;
  const user = req.decoded!;

  if (!user.sellerId) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Seller profile not found')({});
  }

  await services.deleteVerificationDocument(documentId, user.sellerId);

  return sendSuccessRes(StatusCodes.OK)(res, 'Document deleted successfully')({});
});

/**
 * Create product
 */
export const sellerContCreateProduct = catchAsyncFile(async (req: Request, res: Response) => {
  const data = req.body;
  const user = req.decoded!;

  if (!user.sellerId) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Seller profile not found')({});
  }

  const images = req.uploadedFiles;

  const productData = {
    ...data,
    price: parseFloat(data.price),
    quantity: parseInt(data.quantity),
    images: images,
  };

  const product = await services.createProduct(user.sellerId, productData);

  return sendSuccessRes(StatusCodes.CREATED)(res, 'Product created successfully')(product);
});

/**
 * Get seller products
 */
export const sellerContGetProducts = catchAsync(async (req: Request, res: Response) => {
  const user = req.decoded!;
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;

  if (!user.sellerId) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Seller profile not found')({});
  }

  const products = await services.getSellerProducts(user.sellerId, page, limit);

  return sendSuccessRes(StatusCodes.OK)(res, 'Products retrieved successfully')(products);
});

/**
 * Get product by ID
 */
export const sellerContGetProduct = catchAsync(async (req: Request, res: Response) => {
  const { productId } = req.params;

  const product = await services.getProductById(productId);

  if (!product) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Product not found')({});
  }

  return sendSuccessRes(StatusCodes.OK)(res, 'Product retrieved successfully')(product);
});

/**
 * Update product
 */
export const sellerContUpdateProduct = catchAsync(async (req: Request, res: Response) => {
  const { productId } = req.params;
  const data = req.body;
  const user = req.decoded!;

  if (!user.sellerId) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Seller profile not found')({});
  }

  const updatedProduct = await services.updateProduct(productId, user.sellerId, data);

  return sendSuccessRes(StatusCodes.OK)(res, 'Product updated successfully')(updatedProduct);
});

/**
 * Delete product
 */
export const sellerContDeleteProduct = catchAsync(async (req: Request, res: Response) => {
  const { productId } = req.params;
  const user = req.decoded!;

  if (!user.sellerId) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Seller profile not found')({});
  }

  await services.deleteProduct(productId, user.sellerId);

  return sendSuccessRes(StatusCodes.OK)(res, 'Product deleted successfully')({});
});

/**
 * Get seller statistics
 */
export const sellerContGetStats = catchAsync(async (req: Request, res: Response) => {
  const user = req.decoded!;

  if (!user.sellerId) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Seller profile not found')({});
  }

  const stats = await services.getSellerStats(user.sellerId);

  return sendSuccessRes(StatusCodes.OK)(res, 'Statistics retrieved successfully')(stats);
});

/**
 * List orders for a specific product (seller-owned)
 */
export const sellerContGetProductOrders = catchAsync(async (req: Request, res: Response) => {
  const user = req.decoded!;
  const { productId } = req.params;
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;

  if (!user.sellerId) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Seller profile not found')({});
  }

  const orders = await orderServices.listOrdersForProduct(user.sellerId, productId, page, limit);

  return sendSuccessRes(StatusCodes.OK)(res, 'Orders retrieved successfully')(orders);
});
