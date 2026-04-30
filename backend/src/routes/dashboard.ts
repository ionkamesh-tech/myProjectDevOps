import { Router, Response, NextFunction } from 'express';
import { authenticate, AuthRequest } from '../middlewares/authenticate.js';
import { prisma } from '../config/database.js';

const router = Router();

// All dashboard routes require authentication
router.use(authenticate);

// GET /api/dashboard/stats
router.get('/stats', async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const [totalUsers] = await Promise.all([prisma.user.count()]);

    res.json({
      success: true,
      totalUsers,
      activeToday: Math.floor(totalUsers * 0.3), // Example calculation
      revenue: 0,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
