import { Router } from 'express';
import userRoutes from '../modules/user/user.route';
import borrowRoutes from '../modules/borrow/borrow.route';

const router = Router();

router.use('/users', userRoutes);
router.use('/borrow', borrowRoutes);

export default router;
