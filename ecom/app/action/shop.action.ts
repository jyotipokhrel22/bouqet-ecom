'use server';

import { apiFetch, PaginationResponse } from '@/lib/api';
import { ENDPOINTS } from '@/lib/constant';
import { ProductValue } from '@/lib/schema';

// Fetch all public products (paginated)
export const fetchPublicProducts = async (query?: string) => {
  const endpoint = query ? `${ENDPOINTS}?${query}` : ENDPOINTS.PRODUCTS;

  return await apiFetch<PaginationResponse<{ products: ProductValue[] }>>(
    endpoint
  );
};

// Fetch single product details
export const fetchProductById = async (productId: string) => {
  return await apiFetch(`${ENDPOINTS.PRODUCTS}/${productId}`);
};

// Fetch products by category
export const fetchProductsByCategory = async (category: string) => {
  return await apiFetch(`${ENDPOINTS.PRODUCTS}/category/${category}`);
};

// Fetch filter metadata (categories, price ranges, etc.)
export const fetchProductMeta = async () => {
  const categories = await apiFetch(`${ENDPOINTS.PRODUCTS}/meta/categories`);
  const filters = await apiFetch(`${ENDPOINTS.PRODUCTS}/meta/filters`);
  return { categories, filters };
};

export const addToCart = async (data: {
  productId: string;
  quantity: number;
}) => {
  return await apiFetch(`${ENDPOINTS.CART}`, { method: 'POST', body: data });
};
