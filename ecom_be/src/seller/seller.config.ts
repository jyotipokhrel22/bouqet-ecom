import type { VerificationDocumentType } from '@prisma/client';

export const SELLER_PROFILE_IMAGE_FOLDER = 'seller-profiles';
export const SELLER_DOCUMENTS_FOLDER = 'seller-documents';
export const VERIFICATION_DOCUMENT_TYPES: VerificationDocumentType[] = ['CITIZENSHIP', 'LICENSE', 'BUSINESS_CERT'];
export const MAX_DOCUMENTS_PER_TYPE = 3;
