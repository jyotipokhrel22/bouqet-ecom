'use server';

import { apiFetch } from '@/lib/api';
import { ENDPOINTS } from '@/lib/constant';

export type AddressFormState = {
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
};

export type Item = {
  productId: string;
  quantity: number;
  note: string | null;
};

export const placeOrder = async (data: {
  address: AddressFormState;
  type: string;
  items: Item[];
}) => {
  return await apiFetch(ENDPOINTS.ORDER, {
    method: 'POST',
    body: data,
  });
};

export const paywithEsewa = async (data: { token: string }) => {
  return await apiFetch(ENDPOINTS.PAYMENT, {
    method: 'POST',
    body: data,
  });
};

export const initiatePayment = async (data: {
  address: AddressFormState;
  //   paymentMethod: string;
  items: Item[];
}) => {
  return await apiFetch(ENDPOINTS.ORDER, {
    method: 'POST',
    body: data,
  });
};
