import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import * as calculationHistoryController from '../api/internal/calculation-history/controller';

const router = Router();

// Protected calculation history endpoints
router.get('/calculation-history', authMiddleware, calculationHistoryController.getHandler);
router.post('/calculation-history', authMiddleware, calculationHistoryController.postHandler);

export default router;
