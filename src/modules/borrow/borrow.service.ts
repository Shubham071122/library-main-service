import { BorrowRepository } from './borrow.repository';
import { UserRepository } from '../user/user.repository';
import { BookServiceClient } from '../../utils/BookServiceClient';
import { AppError } from '../../utils/AppError';
import { BorrowStatus } from './borrow.entity';

export class BorrowService {
  static async issueBook(userId: string, bookId: string) {
    // Check if user exists
    const user = await UserRepository.findOneBy({ id: userId });
    if (!user) throw new AppError('User not found', 404);

    // Communicate with Book Service - this will throw if unavailable or out of stock
    await BookServiceClient.decreaseBook(bookId);

    const borrow = BorrowRepository.create({
      userId,
      bookId,
      status: BorrowStatus.ISSUED,
    });

    return BorrowRepository.save(borrow);
  }

  static async returnBook(borrowId: string) {
    const borrow = await BorrowRepository.findOneBy({ id: borrowId });
    if (!borrow) throw new AppError('Borrow record not found', 404);
    if (borrow.status === BorrowStatus.RETURNED) throw new AppError('Book already returned', 400);

    // Call Book Service to increase inventory
    await BookServiceClient.increaseBook(borrow.bookId);

    borrow.status = BorrowStatus.RETURNED;
    borrow.returnDate = new Date();

    return BorrowRepository.save(borrow);
  }

  static async getBorrows(userId: string) {
    return BorrowRepository.findHistoryByUser(userId);
  }
}
