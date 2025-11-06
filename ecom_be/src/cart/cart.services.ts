import prisma from '../db';

export const getOrCreateCartForUser = async (userId: string) => {
  const existing = await prisma.cart.findUnique({ where: { userId } });
  if (existing) {
    return existing;
  }

  return prisma.cart.create({ data: { userId } });
};

export const listItemsInCart = async (userId: string) => {
  const cart = await getOrCreateCartForUser(userId);

  return prisma.cartItem.findMany({ where: { cartId: cart.id }, include: { product: true } });
};

export const addItemToCart = async (userId: string, productId: string, quantity: number) => {
  const cart = await getOrCreateCartForUser(userId);

  const existingItem = await prisma.cartItem.findFirst({
    where: { cartId: cart.id, productId },
  });

  if (existingItem) {
    return prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: existingItem.quantity + quantity },
    });
  }

  return prisma.cartItem.create({
    data: { cartId: cart.id, productId, quantity },
  });
};

export const updateCartItemQuantity = async (userId: string, productId: string, quantity: number) => {
  const cart = await getOrCreateCartForUser(userId);
  const item = await prisma.cartItem.findFirst({ where: { cartId: cart.id, productId } });
  if (!item) {
    return null;
  }

  return prisma.cartItem.update({ where: { id: item.id }, data: { quantity } });
};

export const removeItemFromCart = async (userId: string, productId: string) => {
  const cart = await prisma.cart.findUnique({ where: { userId } });
  if (!cart) {
    return 0;
  }
  const item = await prisma.cartItem.findFirst({ where: { cartId: cart.id, productId } });
  if (!item) {
    return 0;
  }
  await prisma.cartItem.delete({ where: { id: item.id } });

  return 1;
};
