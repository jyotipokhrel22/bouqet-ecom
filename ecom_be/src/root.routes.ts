import { Router } from 'express';
import adminRouter from './admin/admin.routes';
import authRouter from './auth/auth.routes';
import { authorizeUserRole, verifyToken } from './middlewares/verifyToken';
import productRouter from './product/product.routes';
import sellerRouter from './seller/seller.routes';
import userRouter from './users/users.routes';
import cartRouter from './cart/cart.routes';
import orderRouter from './order/order.routes';
import paymentRouter from './payments/payments.routes';

const router = Router();

router.use('/auth', authRouter);

router.use('/users', userRouter);

router.use('/seller', sellerRouter);

router.use('/products', productRouter);

router.use('/admin', verifyToken, authorizeUserRole('ADMIN'), adminRouter);

router.use('/cart', cartRouter);

router.use('/orders', orderRouter);

router.use('/payments', paymentRouter);

export default router;
