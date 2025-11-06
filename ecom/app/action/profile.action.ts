'use server';

import { apiFetch } from '@/lib/api';
import { ENDPOINTS } from '@/lib/constant';

export const editProfile = async (data: FormData) => {
  return await apiFetch(ENDPOINTS.SELLER_PRODUCTS, {
    method: 'POST',
    body: data,
  });
};
