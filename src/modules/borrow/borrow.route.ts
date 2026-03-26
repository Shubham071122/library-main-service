import { Router } from 'express';
import { BorrowController } from './borrow.controller';

const router = Router();

router.post('/', BorrowController.issue);
router.post('/:id/return', BorrowController.return);

export default router;
