import { Request, Response } from 'express';
import Notification from '../models/Notification';

export const getMyNotifications = async (req: Request, res: Response) => {
    try {
        const { user_id } = req.query; // Ideally from req.user
        if (!user_id) return res.status(400).json({ message: 'User ID required' });

        const notifications = await Notification.find({ user_id }).sort({ date: -1 }).limit(20);
        res.json(notifications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

export const markAsRead = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await Notification.findByIdAndUpdate(id, { read: true });
        res.json({ message: 'Marked as read' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Internal function to create notification (to be used by other controllers)
export const createNotification = async (userId: string, message: string, type: string = 'info') => {
    try {
        await Notification.create({ user_id: userId, message, type });
        console.log(`Notification created for ${userId}: ${message}`);
    } catch (error) {
        console.error('Failed to create notification', error);
    }
};
