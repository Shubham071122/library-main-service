import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  ManyToOne, 
  JoinColumn 
} from 'typeorm';
import { User } from '../user/user.entity';

export enum BorrowStatus {
  ISSUED = 'ISSUED',
  RETURNED = 'RETURNED',
}

@Entity('borrows')
export class Borrow {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @ManyToOne(() => User, (user) => user.borrows)
  @JoinColumn({ name: 'userId' })
  user!: User;

  @Column()
  bookId!: string; // From book service

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  issueDate!: Date;

  @Column({ type: 'timestamp', nullable: true })
  returnDate?: Date;

  @Column({
    type: 'enum',
    enum: BorrowStatus,
    default: BorrowStatus.ISSUED,
  })
  status!: BorrowStatus;
}
