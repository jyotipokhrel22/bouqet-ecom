import type { User } from '@prisma/client';
import type { AnyObject } from '.';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    export interface Request {
      decoded?: Omit<User, 'password'> & {
        sellerId?: string;
        storeName?: string | null;
      };
      files?:
        | {
            [fieldname: string]: Express.Multer.File[];
          }
        | Express.Multer.File[];
      file?: Express.Multer.File;
      uploadedFiles?: string[];
      uploadDir?: string;
      rateLimitData?: AnyObject;
      allowGuest?: true;
      email?: string;
    }
  }
}
