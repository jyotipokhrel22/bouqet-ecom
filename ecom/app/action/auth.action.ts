'use server';

import { apiFetch } from '@/lib/api';
import { ENDPOINTS } from '@/lib/constant';
import { LoginFormValues, SignupFormValues } from '@/lib/schema';
import { UserDataType } from '@/lib/types';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';

export const signupUser = async (data: SignupFormValues) => {
  return await apiFetch(ENDPOINTS.SIGNUP, {
    method: 'POST',
    body: data,
  });
};

export const resendOtp = async (data: { token: string }) => {
  return await apiFetch(ENDPOINTS.SIGNUP_RESEND_OTP, {
    method: 'POST',
    body: data,
  });
};

export const verifyOtp = async (data: { token: string; otp: string }) => {
  const res = await apiFetch(ENDPOINTS.SIGNUP_VERIFY_OTP, {
    method: 'POST',
    body: data,
  });

  if (!res.success) return res;

  const cookieStore = await cookies();

  cookieStore.set('token', res.data.data.token, {
    httpOnly: true,
  });

  const { id, email, fullname, image, role, updatedAt, username } = res.data
    .data.user as UserDataType;

  cookieStore.set(
    'user',
    JSON.stringify({
      id,
      email,
      fullname,
      image,
      role,
      updatedAt,
      username,
    })
  );
  return res;
};

export const signIn = async (data: LoginFormValues) => {
  const res = await apiFetch(ENDPOINTS.LOGIN, {
    method: 'POST',
    body: data,
  });

  if (!res.success) return res;

  const cookieStore = await cookies();

  cookieStore.set('token', res.data.data.token, {
    httpOnly: true,
  });

  const { id, email, fullname, image, role, updatedAt, username } = res.data
    .data.user as UserDataType;

  cookieStore.set(
    'user',
    JSON.stringify({
      id,
      email,
      fullname,
      image,
      role,
      updatedAt,
      username,
    })
  );
  return res;
};

export const logout = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    return {
      status: false,
      message: 'User is unauthenticated',
    };
  }
  try {
    const responsePromise = await apiFetch(`${ENDPOINTS.LOGOUT}/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ token }),
    });

    if (responsePromise.status) {
      cookieStore.delete('token');
      cookieStore.delete('user');
      revalidatePath('/');
      return {
        status: true,
        message: 'Logout successful',
      };
    }
    throw new Error('Failed to logout');
  } catch {
    return {
      status: false,
      message: 'Failed to logout',
    };
  }
};
