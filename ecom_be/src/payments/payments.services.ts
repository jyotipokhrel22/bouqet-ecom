import prisma from '../db';
import { Prisma } from '@prisma/client';

export const updatePaymentById = (id: string, data: Prisma.PaymentUpdateInput) => {
  return prisma.payment.update({ where: { id }, data });
};
