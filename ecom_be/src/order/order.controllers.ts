import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { catchAsync } from '../utils/catchAsync';
import { sendSuccessRes } from '../utils/formatResponse';
import * as services from './order.services';

export const orderContPlaceOrder = catchAsync(async (req: Request, res: Response) => {
  const userId = req.decoded!.id;
  const data = req.body as unknown;
  const type = req.body.type;

  type PlaceMultipleOrdersInput = Parameters<typeof services.placeMultipleOrders>[1];

  function hasItems(input: unknown): input is PlaceMultipleOrdersInput {
    if (typeof input !== 'object' || input === null) {
      return false;
    }
    const maybe = input as { items?: unknown };

    return Array.isArray(maybe.items);
  }

  if (hasItems(data)) {
    const orders = await services.placeMultipleOrders(userId, data, type);

    return sendSuccessRes(StatusCodes.CREATED)(res, 'Orders placed successfully')(orders);
  }
});

export const orderContCancelOrder = catchAsync(async (req: Request, res: Response) => {
  const userId = req.decoded!.id;
  const { orderId } = req.params;

  const cancelled = await services.cancelOrder(userId, orderId);

  return sendSuccessRes(StatusCodes.OK)(res, 'Order cancelled successfully')(cancelled);
});
