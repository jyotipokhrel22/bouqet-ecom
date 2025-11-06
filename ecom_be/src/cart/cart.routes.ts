import { Router } from 'express';
import * as cont from './cart.controllers';
import { validateData } from '../middlewares/validateData';
import * as schemas from './cart.schemas';
import { authorizeUser, verifyToken } from '../middlewares/verifyToken';

const router = Router();

router.get('/items', verifyToken, authorizeUser, cont.cartContListItems);

router.post('/items', verifyToken, authorizeUser, validateData(schemas.ADD_TO_CART_SCHEMA), cont.cartContAddItem);

router.patch(
  '/items/:productId',
  verifyToken,
  authorizeUser,
  validateData(schemas.CART_ITEM_PARAM_SCHEMA, 'params'),
  validateData(schemas.UPDATE_CART_ITEM_SCHEMA),
  cont.cartContUpdateItem
);

router.delete(
  '/items/:productId',
  verifyToken,
  authorizeUser,
  validateData(schemas.CART_ITEM_PARAM_SCHEMA, 'params'),
  cont.cartContRemoveItem
);

export default router;
