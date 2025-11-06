import { Router } from 'express';
import * as cont from './order.controllers';
import { validateData } from '../middlewares/validateData';
import * as schemas from './order.schemas';
import { authorizeUser, verifyToken } from '../middlewares/verifyToken';

const router = Router();

// Place an order
router.post(
  '/',
  verifyToken,
  authorizeUser,
  validateData(schemas.PLACE_ORDER_SCHEMA),
  cont.orderContPlaceOrder
);

// Cancel an order
router.delete(
  '/:orderId',
  verifyToken,
  authorizeUser,
  validateData(schemas.ORDER_PARAM_SCHEMA, 'params'),
  cont.orderContCancelOrder
);

export default router;


