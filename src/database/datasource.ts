import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { Logger } from '@nestjs/common';

dotenv.config();
const logger = new Logger('Database');

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  entities: ['dist/**/*.entity{.ts,.js}'],
  migrations: ['dist/database/migration/*{.ts,.js}'],
  synchronize: false,
  migrationsRun: true,
  logging: ['error', 'warn'],
  logger: 'advanced-console',
  extra: {
    poolSize: 15,
    synchronous_commit: 'off',
    max: process.env.DB_MAX_CONNECTIONS,
    ssl: process.env.DB_SSL_ENABLED ? { rejectUnauthorized: false } : false,
  },
});

// Initialize data source with proper logging
AppDataSource.initialize()
  .then(() => {
    logger.log('Database Connection Initialized');
    logger.log(`Connected to database: ${process.env.DB_NAME}`);
    logger.log(`Host: ${process.env.DB_HOST}`);
    logger.log(`Environment: ${process.env.NODE_ENV}`);
  })
  .catch((error) => {
    logger.error('Database Connection Error', error.stack);
    logger.error(
      'Connection Details:',
      JSON.stringify(
        {
          host: process.env.DB_HOST,
          port: process.env.DB_PORT,
          database: process.env.DB_NAME,
        },
        null,
        2,
      ),
    );
  });

process.on('SIGINT', () => {
  AppDataSource.destroy()
    .then(() => {
      logger.warn('Database Connection Closed');
      process.exit(0);
    })
    .catch((error) => {
      logger.error('Error closing database connection:', error.stack);
      process.exit(1);
    });
});

export default AppDataSource;
