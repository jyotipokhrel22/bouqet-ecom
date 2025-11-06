import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { catchAsync } from '../utils/catchAsync';
import { sendFailureRes, sendSuccessRes } from '../utils/formatResponse';
import * as services from './cart.services';

export const cartContListItems = catchAsync(async (req: Request, res: Response) => {
  const userId = req.decoded!.id;

  const item = await services.listItemsInCart(userId);

  return sendSuccessRes(StatusCodes.OK)(res, 'Item listed of cart')(item);
});

export const cartContAddItem = catchAsync(async (req: Request, res: Response) => {
  const userId = req.decoded!.id;
  const { productId, quantity } = req.body as { productId: string; quantity: number };

  const item = await services.addItemToCart(userId, productId, quantity || 1);

  return sendSuccessRes(StatusCodes.OK)(res, 'Item added to cart')(item);
});

export const cartContUpdateItem = catchAsync(async (req: Request, res: Response) => {
  const userId = req.decoded!.id;
  const { productId } = req.params;
  const { quantity } = req.body as { quantity: number };

  const updated = await services.updateCartItemQuantity(userId, productId, quantity);
  if (!updated) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Item not found in cart')({});
  }

  return sendSuccessRes(StatusCodes.OK)(res, 'Cart item updated')(updated);
});

export const cartContRemoveItem = catchAsync(async (req: Request, res: Response) => {
  const userId = req.decoded!.id;
  const { productId } = req.params;

  const removed = await services.removeItemFromCart(userId, productId);
  if (!removed) {
    return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'Item not found in cart')({});
  }

  return sendSuccessRes(StatusCodes.OK)(res, 'Item removed from cart')({ removed });
});
