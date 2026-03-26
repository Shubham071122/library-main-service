import { Router } from 'express';
import { UserController } from './user.controller';
import { BorrowController } from '../borrow/borrow.controller';

const router = Router();

router.post('/', UserController.create);
router.get('/', UserController.getAll);
router.get('/:id', UserController.getById);
router.get('/:userId/borrows', BorrowController.listByUser);

export default router;
