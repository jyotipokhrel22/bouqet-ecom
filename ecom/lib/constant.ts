export const ENDPOINTS = {
  // Auth Routes
  SIGNUP: `${process.env.BASE_API}/auth/signup`,
  SIGNUP_VERIFY_OTP: `${process.env.BASE_API}/auth/signup/verify-otp`,
  SIGNUP_RESEND_OTP: `${process.env.BASE_API}/auth/signup/resend-otp`,
  LOGIN: `${process.env.BASE_API}/auth/login`,
  SESSION: `${process.env.BASE_API}/auth/session`,
  LOGOUT: `${process.env.BASE_API}/auth/logout`,
  RESET_PASSWORD_OTP: `${process.env.BASE_API}/auth/reset-password/otp`,
  RESET_PASSWORD: `${process.env.BASE_API}/auth/reset-password`,

  // Seller Profile
  SELLER_PROFILE: `${process.env.BASE_API}/seller/profile`,
  SELLER_STATS: `${process.env.BASE_API}/seller/stats`,
  SELLER_DOCUMENTS: `${process.env.BASE_API}/seller/documents`,
  SELLER_DOCUMENT_BY_ID: (documentId: string) =>
    `${process.env.BASE_API}/seller/documents/${documentId}`,
  SELLER_PRODUCTS: `${process.env.BASE_API}/seller/products`,
  SELLER_PRODUCT_BY_ID: (productId: string) =>
    `${process.env.BASE_API}/seller/products/${productId}`,

  //order
  ORDER: `${process.env.BASE_API}/orders`,

  //payment
  PAYMENT: `${process.env.BASE_API}/payments/esewa`,
  PAYMENT_INIT: `${process.env.BASE_API}/payments/esewa/initiate`,
  //cart
  CART: `${process.env.BASE_API}/cart/items`,

  // Public Product Routes
  PRODUCTS: `${process.env.BASE_API}/products`,
  PRODUCT_BY_ID: (productId: string) =>
    `${process.env.BASE_API}/products/${productId}`,
  PRODUCTS_BY_CATEGORY: (category: string) =>
    `${process.env.BASE_API}/products/category/${category}`,
  PRODUCT_META_CATEGORIES: `${process.env.BASE_API}/products/meta/categories`,
  PRODUCT_META_FILTERS: `${process.env.BASE_API}/products/meta/filters`,
};
