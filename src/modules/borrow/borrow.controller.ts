import { Request, Response, NextFunction } from 'express';
import { BorrowService } from './borrow.service';

export class BorrowController {
  static async issue(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, bookId } = req.body;
      const borrow = await BorrowService.issueBook(userId, bookId);
      res.status(201).json({ status: 'success', data: borrow });
    } catch (err) {
      next(err);
    }
  }

  static async return(req: Request, res: Response, next: NextFunction) {
    try {
      const borrow = await BorrowService.returnBook(req.params.id);
      res.status(200).json({ status: 'success', data: borrow });
    } catch (err) {
      next(err);
    }
  }

  static async listByUser(req: Request, res: Response, next: NextFunction) {
    try {
      const borrows = await BorrowService.getBorrows(req.params.userId);
      res.status(200).json({ status: 'success', data: borrows });
    } catch (err) {
      next(err);
    }
  }
}
