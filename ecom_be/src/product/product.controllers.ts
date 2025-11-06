import { Request, Response } from 'express';
import { catchAsync } from '../utils/catchAsync';
import { sendFailureRes, sendSuccessRes } from '../utils/formatResponse';
import { StatusCodes } from 'http-status-codes';
import * as services from './product.services';

/**
 * Get all products with pagination and filters
 */
export const productContGetProducts = catchAsync(async (req: Request, res: Response) => {
  const { page, limit, category, minPrice, maxPrice, condition, material, era, search, sortBy, sortOrder } = req.query;

  const filters = {
    page: page ? parseInt(page as string) : undefined,
    limit: limit ? parseInt(limit as string) : undefined,
    category: category as string | undefined,
    minPrice: minPrice ? parseFloat(minPrice as string) : undefined,
    maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined,
    condition: condition as string | undefined,
    material: material as string | undefined,
    era: era as string | undefined,
    search: search as string | undefined,
    sortBy: sortBy as 'price' | 'createdAt' | 'name' | undefined,
    sortOrder: sortOrder as 'asc' | 'desc' | undefined,
  };

  const result = await services.getProducts(filters);

  return sendSuccessRes(StatusCodes.OK)(res, 'Products retrieved successfully')(result);
});

/**
 * Get product by ID
 */
export const productContGetProduct = catchAsync(async (req: Request, res: Response) => {
  const { productId } = req.params;

  const product = await services.getProductById(productId);

  if (!product) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Product not found')({});
  }

  return sendSuccessRes(StatusCodes.OK)(res, 'Product retrieved successfully')(product);
});

/**
 * Get products by category
 */
export const productContGetProductsByCategory = catchAsync(async (req: Request, res: Response) => {
  const { category } = req.params;
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;

  const result = await services.getProductsByCategory(category, page, limit);

  return sendSuccessRes(StatusCodes.OK)(res, 'Products retrieved successfully')(result);
});

/**
 * Get distinct categories
 */
export const productContGetCategories = catchAsync(async (req: Request, res: Response) => {
  const categories = await services.getCategories();

  return sendSuccessRes(StatusCodes.OK)(res, 'Categories retrieved successfully')(categories);
});

/**
 * Get filter options
 */
export const productContGetFilterOptions = catchAsync(async (req: Request, res: Response) => {
  const filterOptions = await services.getFilterOptions();

  return sendSuccessRes(StatusCodes.OK)(res, 'Filter options retrieved successfully')(filterOptions);
});
