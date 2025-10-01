import { Router } from 'express';
import * as calculatorController from '../api/external/public/calculator/controller';

const router = Router();

// Public calculator endpoints
router.post('/calculator/calculate', calculatorController.postHandler);

export default router;
