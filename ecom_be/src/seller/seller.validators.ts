import { NextFunction, Request, Response } from 'express';
import { catchAsync } from '../utils/catchAsync';
import { sendFailureRes } from '../utils/formatResponse';
import { StatusCodes } from 'http-status-codes';

export const validateDocumentForUpload = catchAsync((req: Request, res: Response, next: NextFunction) => {
  // @ts-expect-error document doesn't exist
  const [document] = req.document;

  if (!document) {
    return sendFailureRes(StatusCodes.BAD_REQUEST)(res, 'Missing/Invalid document')({});
  }

  return next();
});

export const validateImagesForProduct = catchAsync((req: Request, res: Response, next: NextFunction) => {
  const images = req.uploadedFiles;

  if (!images || images.length === 0) {
    return sendFailureRes(StatusCodes.BAD_REQUEST)(res, 'At least one product image is required')({});
  }

  if (images.length > 10) {
    return sendFailureRes(StatusCodes.BAD_REQUEST)(res, 'Maximum 10 images allowed per product')({});
  }

  return next();
});
