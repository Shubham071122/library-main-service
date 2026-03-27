import 'reflect-metadata';
import express from 'express';
import { config } from './config';
import { initDB } from './loaders/database';
import { loadExpress } from './loaders/express';

async function startServer() {
  const app = express();

  await initDB();
  loadExpress(app);

  app.listen(config.port, '0.0.0.0', () => {
    console.log(`
      Main Service: Library Management
      Port: ${config.port}
      Env: ${config.env}
    `);
  });
}

startServer();
