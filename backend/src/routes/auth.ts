import { Router } from 'express';
import { authController } from '../controllers/authController.js';
import { authenticate } from '../middlewares/authenticate.js';

const router = Router();

// POST /api/auth/register
router.post('/register', authController.register);

// POST /api/auth/login
// for github test
router.post('/login', authController.login);

// GET /api/auth/me  (protected)
router.get('/me', authenticate, authController.me);

export default router;
