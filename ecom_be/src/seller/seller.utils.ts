import Joi from 'joi';
import type { VerificationDocumentType } from '@prisma/client';

export const isEmail = (identifier: string) => {
  const { error } = Joi.string().email().validate(identifier);

  return !error;
};

export const isValidDocumentType = (type: string): type is VerificationDocumentType => {
  return ['CITIZENSHIP', 'LICENSE', 'BUSINESS_CERT'].includes(type);
};
