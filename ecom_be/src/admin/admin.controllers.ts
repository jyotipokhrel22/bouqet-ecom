import type { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { fetchUsersWithPagination, updateUserById } from '../users/users.services';
import { catchAsync } from '../utils/catchAsync';
import { sendSuccessRes } from '../utils/formatResponse';

export const adminContFetchUsers = catchAsync(async (req: Request, res: Response) => {
  const { limit, page, isBanned, roles } = req.body;

  const users = await fetchUsersWithPagination({
    limit,
    page,
    isBannedStatus: isBanned,
    roles,
  });

  return sendSuccessRes(StatusCodes.OK)(res, 'Users List fetched successfully')(users);
});

export const adminContBanUser = catchAsync(async (req: Request, res: Response) => {
  const userId = req.params.userId;

  const data = await updateUserById(userId, { isBanned: true });

  return sendSuccessRes(StatusCodes.OK)(res, 'User banned')(data);
});
export const adminContUnbanUser = catchAsync(async (req: Request, res: Response) => {
  const userId = req.params.userId;

  const data = await updateUserById(userId, { isBanned: false });

  return sendSuccessRes(StatusCodes.OK)(res, 'User banned')(data);
});
