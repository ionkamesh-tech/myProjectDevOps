import 'dotenv/config';
import app from './app.js';
import { logger } from './utils/logger.js';
import { prisma } from './config/database.js';

const PORT = process.env.PORT ?? 5000;

async function main() {
  // Verify database connection
  await prisma.$connect();
  logger.info('Database connected');

  app.listen(PORT, () => {
    logger.info(`Server running on http://localhost:${PORT}`);
    logger.info(`Environment: ${process.env.NODE_ENV}`);
  });
}

main().catch((err) => {
  logger.error('Failed to start server', { error: err });
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  logger.info('SIGTERM received, shutting down gracefully');
  await prisma.$disconnect();
  process.exit(0);
});
