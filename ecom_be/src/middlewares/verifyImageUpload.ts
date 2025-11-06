import { Request, Response, NextFunction } from 'express';
import HttpStatus from 'http-status-codes';
import { sendFailureRes } from '../utils/formatResponse';

export const verifyImageUpload = (req: Request, res: Response, next: NextFunction) => {
  const hasFile =
    (req.file && Object.keys(req.file).length > 0) ||
    (req.files && (Array.isArray(req.files) ? req.files.length > 0 : Object.keys(req.files).length > 0));

  if (!hasFile) {
    return sendFailureRes(HttpStatus.BAD_REQUEST)(res, 'Upload at least one image')({});
  }

  next();
};
