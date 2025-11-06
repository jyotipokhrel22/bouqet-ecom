'use server';

import { cookies } from 'next/headers';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface FetchOptions<T = any> {
  method?: HttpMethod;
  headers?: Record<string, string>;
  body?: T;
  params?: Record<string, string | number>;
}

interface ApiResponse<T = any> {
  success: boolean;
  status: number;
  data?: T;
  message?: string;
  error?: any;
}

export interface PaginationResponse<T = any> extends ApiResponse<T> {
  pagination?: {
    page: number;
    limit: number;
    total: number;
  };
}

export const apiFetch = async <T = any>(
  url: string,
  options: FetchOptions = {}
): Promise<ApiResponse<T>> => {
  const { method = 'GET', headers = {}, body, params } = options;

  let query = '';
  if (params) {
    const queryString = new URLSearchParams(
      Object.entries(params).map(([key, value]) => [key, String(value)])
    ).toString();
    query = `?${queryString}`;
  }

  const token = (await cookies()).get('token')?.value;
  const isFormData = body instanceof FormData;

  const config: RequestInit = {
    method,
    headers: {
      // DO NOT set Content-Type for FormData — browser sets it with boundary
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: isFormData ? body : body ? JSON.stringify(body) : undefined,
    credentials: 'include',
  };

  try {
    const response = await fetch(`${url}${query}`, config);
    const contentType = response.headers.get('content-type');
    const isJson = contentType?.includes('application/json');

    let data: any;
    if (isJson) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message: data?.message || 'Request failed',
        error: data,
      };
    }

    return {
      success: true,
      status: response.status,
      data: data.data,
    };
  } catch (error) {
    console.error('API Fetch Error:', error);
    return {
      success: false,
      status: 500,
      message: 'Network or server error',
      error,
    };
  }
};
