import { NextFunction, Request, Response } from 'express';
import { catchAsync } from '../utils/catchAsync';
import { sendFailureRes } from '../utils/formatResponse';
import { StatusCodes } from 'http-status-codes';
import { PRODUCT_MAX_LIMIT } from './product.config';

export const validateProductListParams = catchAsync((req: Request, res: Response, next: NextFunction) => {
  const { limit } = req.query;

  if (limit && parseInt(limit as string) > PRODUCT_MAX_LIMIT) {
    return sendFailureRes(StatusCodes.BAD_REQUEST)(res, `Maximum limit is ${PRODUCT_MAX_LIMIT}`)({});
  }

  return next();
});
