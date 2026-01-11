import mongoose, { Schema, Document } from 'mongoose';

export interface INotification extends Document {
    message: string;
    user_id: mongoose.Types.ObjectId;
    read: boolean;
    type: 'info' | 'warning' | 'success' | 'error';
    date: Date;
}

const NotificationSchema: Schema = new Schema({
    message: { type: String, required: true },
    user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    read: { type: Boolean, default: false },
    type: { type: String, enum: ['info', 'warning', 'success', 'error'], default: 'info' },
    date: { type: Date, default: Date.now }
});

export default mongoose.model<INotification>('Notification', NotificationSchema);
