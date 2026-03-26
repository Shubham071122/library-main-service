import { AppDataSource } from '../../loaders/database';
import { Borrow, BorrowStatus } from './borrow.entity';

export const BorrowRepository = AppDataSource.getRepository(Borrow).extend({
  findActiveByUser(userId: string) {
    return this.find({ 
      where: { userId, status: BorrowStatus.ISSUED },
      order: { issueDate: 'DESC' }
    });
  },
  findHistoryByUser(userId: string) {
    return this.find({ 
      where: { userId },
      order: { issueDate: 'DESC' }
    });
  }
});
