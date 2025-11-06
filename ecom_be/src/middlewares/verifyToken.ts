import type { UserRole } from '@prisma/client';
import type { NextFunction, Request, Response } from 'express';
import HttpStatus, { StatusCodes } from 'http-status-codes';
import jwt from 'jsonwebtoken';
import { AUTH_TOKEN_COOKIE_NAME } from '../auth/auth.config';
import prisma from '../db';
import { catchAsync } from '../utils/catchAsync';
import { sendFailureRes } from '../utils/formatResponse';

/**
 * Middleware to verify JWT token and attach user data to request
 */
export const verifyToken = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  try {
    let token = req.headers['authorization'] || req.cookies[AUTH_TOKEN_COOKIE_NAME];

    if (!token) {
      return sendFailureRes(HttpStatus.UNAUTHORIZED)(res, 'Not authorized')({});
    }

    // Strip "Bearer" prefix if present
    if (token.startsWith('Bearer')) {
      token = token.split(' ')[1];
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as jwt.JwtPayload;
    const id = decoded.id;

    // Fetch user and include seller profile
    const userDetails = await prisma.user.findFirst({
      where: { id },
      include: {
        sellerProfile: {
          select: { id: true, verified: true, storeName: true },
        },
      },
    });

    if (!userDetails) {
      return sendFailureRes(StatusCodes.UNAUTHORIZED)(res, 'User not found or unauthorized')({});
    }

    if (userDetails.isBanned) {
      return sendFailureRes(StatusCodes.UNAUTHORIZED)(res, 'Your account has been banned')({});
    }

    // Remove password from returned user data
    const { password: _password, sellerProfile, ...user } = userDetails;

    // Attach to request (so routes can use req.decoded)
    req.decoded = {
      ...user,
      sellerId: sellerProfile?.id,
      storeName: sellerProfile?.storeName,
    };

    return next();
  } catch (err) {
    return sendFailureRes(StatusCodes.UNAUTHORIZED)(res, 'Invalid or expired token')({});
  }
});

/**
 * Middleware: Ensure user exists in decoded token
 */
export const authorizeUser = catchAsync((req: Request, res: Response, next: NextFunction) => {
  const id = req.decoded?.id;

  if (!id) {
    return sendFailureRes(StatusCodes.UNAUTHORIZED)(res, 'You must be logged in to continue')({});
  }

  return next();
});

/**
 * Middleware: Check if user has the required role (e.g. SELLER, ADMIN)
 */
export const authorizeUserRole = (role: UserRole) =>
  catchAsync((req: Request, res: Response, next: NextFunction) => {
    const user = req.decoded;

    if (!user?.id) {
      return sendFailureRes(StatusCodes.UNAUTHORIZED)(res, 'You must be logged in to continue')({});
    }

    if (user?.role !== role) {
      return sendFailureRes(StatusCodes.UNAUTHORIZED)(res, `Only ${role}s can perform this action`)({});
    }

    return next();
  });
