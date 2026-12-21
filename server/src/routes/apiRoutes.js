import { Router } from 'express';
import { getDessertById, getDesserts } from '../controllers/dessertController.js';
import { getNaturePillars } from '../controllers/natureController.js';
import { getLocation } from '../controllers/locationController.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'four-laban-server',
    timestamp: new Date().toISOString(),
  });
});

router.get('/desserts', getDesserts);
router.get('/desserts/:id', getDessertById);
router.get('/nature', getNaturePillars);
router.get('/location', getLocation);

export default router;
