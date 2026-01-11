import { Router } from 'express';
import { updatePosition, getTrackingHistory } from '../controllers/TrackingController';

const router = Router();

// POST /api/tracking
router.post('/', updatePosition);

// GET /api/tracking/:transport_id
router.get('/:transport_id', getTrackingHistory);

export default router;
