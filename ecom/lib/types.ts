export type UserDataType = {
  id: string;
  email: string;
  username: string;
  fullname: string | null;
  image: string | null;
  role: string;
  updatedAt: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  currency: string;
  quantity: number;
  condition: string;
  material: string;
  era: string;
  images: string[]; // assuming it's an array of image URLs
  createdAt: string;
  updatedAt: string;
  sellerId: string;
};

export type CartItem = {
  id: string;
  cartId: string;
  productId: string;
  quantity: number;
  addedAt: string;
  product: Product;
};
