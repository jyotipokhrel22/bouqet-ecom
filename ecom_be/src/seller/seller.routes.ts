import { Router } from 'express';
import * as cont from './seller.controllers';
// import { uploadFile } from '../middlewares/uploadFile';
import { authorizeUserRole, verifyToken } from '../middlewares/verifyToken';
import { validateData } from '../middlewares/validateData';
import * as schemas from './seller.schemas';
import { upload } from '../utils/multer.config';
import { uploadFile } from '../middlewares/uploadFile';
import * as validators from './seller.validators';
import { validateProductData } from '../product/validateProductData';

const router = Router();

// All routes require authentication and SELLER role
router.use(verifyToken, authorizeUserRole('SELLER'));

// Seller Profile Routes
router.get('/profile', cont.sellerContGetProfile);
router.patch('/profile', validateData(schemas.SELLER_PROFILE_UPDATE_SCHEMA), cont.sellerContUpdateProfile);

// Seller Statistics
router.get('/stats', cont.sellerContGetStats);

router.get('/documents', cont.sellerContGetDocuments);
router.delete('/documents/:documentId', cont.sellerContDeleteDocument);

// Product Routes
router.post(
  '/products',
  upload.array('files', 5),
  uploadFile(true),
  validators.validateImagesForProduct,
  validateProductData(schemas.CREATE_PRODUCT_SCHEMA),
  cont.sellerContCreateProduct
);

router.get('/products', cont.sellerContGetProducts);
router.get('/products/:productId', cont.sellerContGetProduct);
router.get('/products/:productId/orders', cont.sellerContGetProductOrders);
router.patch('/products/:productId', validateData(schemas.UPDATE_PRODUCT_SCHEMA), cont.sellerContUpdateProduct);
router.delete('/products/:productId', cont.sellerContDeleteProduct);

export default router;
