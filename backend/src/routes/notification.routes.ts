import { Router } from 'express';
import { getMyNotifications, markAsRead } from '../controllers/NotificationController';

const router = Router();

// GET /api/notifications?user_id=...
router.get('/', getMyNotifications);

// PUT /api/notifications/:id/read
router.put('/:id/read', markAsRead);

export default router;
