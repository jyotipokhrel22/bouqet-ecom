import { NextFunction, Request, Response } from 'express';
import { validateZod } from '../utils/validate';
import { ZodError, ZodSchema } from 'zod';
import { sendFailureRes } from '../utils/formatResponse';
import { StatusCodes } from 'http-status-codes';

type DataSource = 'body' | 'query' | 'params';

export const validateProductData =
  (schema: ZodSchema, dataSource: DataSource = 'body') =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await validateZod(req[dataSource], schema);

      return next();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      if (error instanceof ZodError) {
        sendFailureRes(StatusCodes.BAD_REQUEST)(res, 'validation_error')(error.formErrors.fieldErrors);
      } else {
        next(error);
      }
    }
  };
