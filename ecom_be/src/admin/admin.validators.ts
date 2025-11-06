import type { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { getUserById } from '../users/users.services';
import { catchAsync } from '../utils/catchAsync';
import { sendFailureRes } from '../utils/formatResponse';

export const validateUserBanOrUnban = (action: 'ban' | 'unban') =>
  catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const { userId } = req.params;
    const isBanning = action === 'ban';

    const userDetails = await getUserById(userId);

    if (!userDetails) {
      return sendFailureRes(StatusCodes.NOT_FOUND)(res, 'User does not exist')({});
    }

    if (isBanning) {
      if (userDetails.isBanned) {
        return sendFailureRes(StatusCodes.BAD_REQUEST)(res, 'User is already banned')({});
      }
    } else {
      if (userDetails.isBanned === false) {
        return sendFailureRes(StatusCodes.BAD_REQUEST)(res, 'User is already unbanned')({});
      }
    }

    return next();
  });
