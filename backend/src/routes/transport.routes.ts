import { Router } from 'express';
import { createTransport, assignDriver, getTransports, updateStatus } from '../controllers/TransportController';
// import { authenticate, authorize } from '../middleware/auth'; // TO DO

const router = Router();

// Create (Client)
router.post('/', createTransport);

// Assign (Admin)
router.put('/:id/assign', assignDriver);

// Get List
router.get('/', getTransports);

// Update Status (Chauffeur)
router.put('/:id/status', updateStatus);

export default router;
