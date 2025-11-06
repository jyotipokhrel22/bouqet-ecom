import { Router } from 'express';
import * as cont from './product.controllers';
import { validateData } from '../middlewares/validateData';
import * as schemas from './product.schemas';
import * as validators from './product.validators';

const router = Router();

// Product listing routes (public)
router.get(
  '/',
  validateData(schemas.PRODUCT_LIST_QUERY_SCHEMA, 'query'),
  validators.validateProductListParams,
  cont.productContGetProducts
);

// Get product by ID
router.get('/:productId', validateData(schemas.PRODUCT_DETAIL_QUERY_SCHEMA, 'params'), cont.productContGetProduct);

// Get products by category
router.get('/category/:category', cont.productContGetProductsByCategory);

// Get filter options
router.get('/meta/categories', cont.productContGetCategories);
router.get('/meta/filters', cont.productContGetFilterOptions);

export default router;
