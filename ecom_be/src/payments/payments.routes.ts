import { Router } from 'express';
import { paymentContEsewaInitiate, paymentContEsewaPaymentSuccess } from './payments.controllers';
import { validateData } from '../middlewares/validateData';
import { ESEWA_INITIATE_SCHEMA, ESEWA_SUCCESS_SCHEMA } from './payments.schemas';

const router = Router();

// GET /api/payments/esewa

router.post('/esewa/initiate', validateData(ESEWA_INITIATE_SCHEMA), paymentContEsewaInitiate);
router.post('/esewa', validateData(ESEWA_SUCCESS_SCHEMA), paymentContEsewaPaymentSuccess);

export default router;
