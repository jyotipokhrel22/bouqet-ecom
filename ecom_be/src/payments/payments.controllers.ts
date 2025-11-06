import { Request, Response } from 'express';
import { catchAsync } from '../utils/catchAsync';
import { sendFailureRes, sendSuccessRes } from '../utils/formatResponse';
import { StatusCodes } from 'http-status-codes';
import { generateEsewasignature, processEsewaToken } from './payment.utils';
import { updatePaymentById } from './payments.services';
import { ESEWA_INITIATE_SCHEMA } from './payments.schemas';

export const paymentContEsewaPaymentSuccess = catchAsync(async (req: Request, res: Response) => {
  const { token } = req.body;
  const paymentDetails = processEsewaToken(token);

  if (!paymentDetails) {
    sendFailureRes(StatusCodes.UNAUTHORIZED)(res, 'INVALID TOKEN')({});
  }

  if (paymentDetails.status === 'COMPLETE') {
    await updatePaymentById(paymentDetails.transaction_uuid, { status: 'COMPLETED' });
  }

  return sendSuccessRes(StatusCodes.OK)(res, 'Payment Successfull')({});
});

export const paymentContEsewaInitiate = catchAsync((req: Request, res: Response) => {
  // eslint-disable-next-line camelcase
  const { total_amount, transaction_uuid, product_code } = req.body as ESEWA_INITIATE_SCHEMA;
  const signedFieldNames = 'total_amount,transaction_uuid,product_code';
  const data = {
    // eslint-disable-next-line camelcase
    total_amount,
    // eslint-disable-next-line camelcase
    transaction_uuid,
    // eslint-disable-next-line camelcase
    product_code,
  };

  const message = signedFieldNames
    .split(',')
    .map((field) => `${field}=${data[field as keyof typeof data]}`)
    .join(',');

  const signature = generateEsewasignature(message);

  return sendSuccessRes(StatusCodes.OK)(res, 'Payment Initiated')({ signature });
});
