import { Router } from 'express';
import { reportIncident } from '../controllers/IncidentController';

const router = Router();

// POST /api/incidents
router.post('/', reportIncident);

export default router;
