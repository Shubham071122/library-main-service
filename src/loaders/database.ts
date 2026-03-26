import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { config } from '../config';
import { User } from '../modules/user/user.entity';
import { Borrow } from '../modules/borrow/borrow.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: config.database.host,
  port: config.database.port,
  username: config.database.username,
  password: config.database.password,
  database: config.database.database,
  synchronize: false,
  logging: config.env === 'development',
  entities: [User, Borrow],
  migrations: [__dirname + '/../migrations/*.ts'],
  schema: config.database.schema,
});

export const initDB = async () => {
  try {
    await AppDataSource.initialize();
    console.log('Main DB Initialized');
  } catch (err) {
    console.error('Main DB Error:', err);
    process.exit(1);
  }
};
