/* eslint-disable camelcase */
import prisma from '../db';
import { OrderStatus, type Prisma } from '@prisma/client';
import { generateEsewasignature } from '../payments/payment.utils';

type ShippingAddress = {
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
};

type PlaceMultipleOrdersInput = {
  items: Array<{
    productId: string;
    quantity: number;
    note?: string;
  }>;
  address: ShippingAddress;
};

export async function placeMultipleOrders(userId: string, data: PlaceMultipleOrdersInput, type?: 'CASH_ON_DELIVERY') {
  if (!data.items || data.items.length === 0) {
    throw new Error('No items provided');
  }

  type CreatedOrder = Prisma.OrderGetPayload<{ include: { items: true; customer: true; payment: true } }>;

  const createdOrders = await prisma.$transaction(async (tx) => {
    const orderPromises: Array<Promise<CreatedOrder>> = data.items.map(async (item) => {
      if (item.quantity <= 0) {
        throw new Error('Quantity must be greater than zero');
      }

      const product = await tx.product.findUnique({ where: { id: item.productId } });
      if (!product) {
        throw new Error('Product not found');
      }

      const totalAmount = product.price * item.quantity;

      const createdOrder = await tx.order.create({
        data: {
          customerId: userId,
          totalAmount,
          shippingAddress: {
            street: data.address.street,
            city: data.address.city,
            state: data.address.state,
            country: data.address.country,
            zipCode: data.address.zipCode,
          },
          items: {
            create: [
              {
                productId: product.id,
                quantity: item.quantity,
                price: product.price,
              },
            ],
          },
        },
      });

      await tx.payment.create({
        data: {
          orderId: createdOrder.id,
          amount: totalAmount,
          paymentMethod: type,
        },
      });

      const orderWithRelations = await tx.order.findUnique({
        where: { id: createdOrder.id },
        include: {
          items: true,
          customer: true,
          payment: true,
        },
      });

      return orderWithRelations as CreatedOrder;
    });

    const results = await Promise.all(orderPromises);
    const TAX = 10;

    // eslint-disable-next-line camelcase
    const transaction_uuid = results
      .map((order) => order.payment?.id)
      .filter(Boolean)
      .join('-');
    const total_amount = results.reduce((sum, order) => sum + order.totalAmount, 0) + TAX;
    const product_code = 'EPAYTEST';

    const signedFieldNames = `total_amount=${total_amount},transaction_uuid=${transaction_uuid},product_code=${product_code}`;

    const signature = generateEsewasignature(signedFieldNames);

    return {
      orders: results,
      payment: {
        transaction_uuid: transaction_uuid,
        total_amount,
        amount: total_amount - TAX,
        tax_amount: TAX,
        product_code: product_code,
        signature,
      },
    };
  });

  return createdOrders;
}

export async function cancelOrder(userId: string, orderId: string) {
  const existing = await prisma.order.findUnique({ where: { id: orderId } });

  if (!existing) {
    throw new Error('Order not found');
  }

  if (existing.customerId !== userId) {
    throw new Error('Not authorized to cancel this order');
  }

  const cancelled = await prisma.order.update({
    where: { id: orderId },
    data: { status: OrderStatus.CANCELLED },
    include: { items: true },
  });

  return cancelled;
}

export async function listOrdersForProduct(sellerId: string, productId: string, page: number, limit: number) {
  const skip = Math.max(0, (page - 1) * limit);
  const take = Math.max(1, limit);

  const where = {
    items: {
      some: {
        productId,
        product: {
          sellerId: sellerId,
        },
      },
    },
  } as const;

  const [total, items] = await Promise.all([
    prisma.order.count({ where }),
    prisma.order.findMany({
      where,
      skip,
      take,
      orderBy: { orderDate: 'desc' },
      include: {
        items: {
          where: { productId },
          include: { product: true },
        },
        customer: true,
      },
    }),
  ]);

  return {
    page,
    limit,
    total,
    items,
    productId,
    sellerId,
  };
}
