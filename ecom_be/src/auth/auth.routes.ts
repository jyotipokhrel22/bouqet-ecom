import { Router } from 'express';
import * as schemas from './auth.schemas';
import * as cont from './auth.controllers';
import * as validators from './auth.validators';
import { validateData } from '../middlewares/validateData';
import { verifyToken } from '../middlewares/verifyToken';

const router = Router();

// POST /api/auth/sigup
router.post(
  '/signup',
  validateData(schemas.SIGNUP_SCHEMA),
  validators.validateDuplicateDataForSignup,
  cont.authContValidateSignpRequest
);

// POST /signup/verify-otp
router.post(
  '/signup/verify-otp',
  validateData(schemas.OPT_VERIFICATION_SCHEMA),
  validators.validateDuplicateDataForSignupOtpVerification,
  cont.authContVerifysignUpOtp
);

// POST /api/login
router.post('/login', validateData(schemas.LOGIN_SCHEMA), cont.authContLogin);

// GET /api/login
router.get('/session', verifyToken, cont.authContGetSession);

// GET /api/logout
router.get('/logout', cont.authContLogout);

router.post(
  '/signup/resend-otp',
  validateData(schemas.RESEND_OTP_SCHEMA),
  validators.validateResendSignupOtp,
  cont.authContResendSignupOtp
);

router.post(
  '/reset-password/otp',
  validateData(schemas.RESET_PASSWORD_OTP_SCHEMA),
  validators.validateResetPasswordInitiate,
  cont.authContSendResetPasswordOtp
);

router.patch('/reset-password', validateData(schemas.RESET_PASSWORD_SCHEMA), cont.authContResetPassword);

export default router;
