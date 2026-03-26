import { UserRepository } from './user.repository';
import { AppError } from '../../utils/AppError';
import { User } from './user.entity';

export class UserService {
  static async createUser(data: Partial<User>) {
    if (!data.email) throw new AppError('Email required', 400);
    const existing = await UserRepository.findByEmail(data.email);
    if (existing) throw new AppError('User already exists', 400);
    
    const user = UserRepository.create(data);
    return UserRepository.save(user);
  }

  static async getUsers() {
    return UserRepository.find();
  }

  static async getUserById(id: string) {
    const user = await UserRepository.findOneBy({ id });
    if (!user) throw new AppError('User not found', 404);
    return user;
  }
}
