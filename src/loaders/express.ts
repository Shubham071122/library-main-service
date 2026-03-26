import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { errorHandler } from '../middlewares/errorHandler';
import routes from '../routes';

export const loadExpress = (app: express.Application) => {
  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(morgan('dev'));

  app.use('/api', routes);
  app.use('/health', (req, res) => {
    res.status(200).json({ status: 'success', message: 'OK' });
  });

  app.all('*', (req, res, next) => {
    next(new Error(`Can't find ${req.originalUrl} on this server!`));
  });

  app.use(errorHandler);
};
