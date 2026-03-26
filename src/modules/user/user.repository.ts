import { AppDataSource } from '../../loaders/database';
import { User } from './user.entity';

export const UserRepository = AppDataSource.getRepository(User).extend({
  findByEmail(email: string) {
    return this.findOneBy({ email });
  }
});
