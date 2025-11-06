import { badRequest } from '@hapi/boom';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import { catchAsyncFile } from '../utils/catchAsync';
import { pb } from './pocketbaseClient';

export const uploadFile = (multiples = false) =>
  catchAsyncFile(async (req: Request, res: Response, next: NextFunction) => {
    // Authenticate with PocketBase admin
    await pb.collection('_superusers').authWithPassword(process.env.POCKERBASE_EMAIL!, process.env.POCKERBASE_PASS!);
    // Handle single or multiple files
    const files = multiples ? (req.files as Express.Multer.File[]) : [req.file as Express.Multer.File];

    // Validate files
    if (!files || files.length === 0) {
      return next(badRequest('No files attached'));
    }

    // Prepare FormData for PocketBase
    const formData = new FormData();
    formData.append('title', req.body.title || files[0].originalname || 'Product Images');

    // Append each file as a Blob to the 'file' field
    try {
      for (const file of files) {
        const fileBuffer = fs.readFileSync(file.path);
        const blob = new Blob([fileBuffer], { type: file.mimetype });
        formData.append('file', blob, file.originalname);
      }

      // Create record in Documents collection
      const record = await pb.collection('Documents').create(formData, { $autoCancel: false });

      // Clean up uploaded files
      files.forEach((file) => fs.unlinkSync(file.path));

      // Generate file URLs
      const fileUrls = Array.isArray(record.file)
        ? record.file.map(
            (filename: string) =>
              `${process.env.POCKERBASE_BASE_URL}/api/files/${record.collectionId}/${record.id}/${filename}`
          )
        : [`${process.env.POCKERBASE_BASE_URL}/api/files/${record.collectionId}/${record.id}/${record.file}`];

      // Attach URLs to request
      req.uploadedFiles = fileUrls;

      next();
    } catch (error) {
      return next(badRequest('Failed to upload files to PocketBase'));
    }
  });
