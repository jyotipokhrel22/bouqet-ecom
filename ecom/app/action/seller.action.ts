'use server';

import { apiFetch } from '@/lib/api';
import { ENDPOINTS } from '@/lib/constant';
import { ProductValue } from '@/lib/schema';

export const addProduct = async (data: FormData) => {
  return await apiFetch(ENDPOINTS.SELLER_PRODUCTS, {
    method: 'POST',
    body: data,
  });
};

export const fetchSellerProducts = async () => {
  return await apiFetch<{ data: ProductValue[] }>(ENDPOINTS.SELLER_PRODUCTS);
};
