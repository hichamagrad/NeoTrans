import mongoose, { Schema, Document } from 'mongoose';

export interface ITracking extends Document {
    transport_id: mongoose.Types.ObjectId;
    latitude: number;
    longitude: number;
    vitesse: number;
    horodatage: Date;
}

const TrackingSchema: Schema = new Schema({
    transport_id: { type: Schema.Types.ObjectId, ref: 'Transport', required: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    vitesse: { type: Number, required: true },
    horodatage: { type: Date, default: Date.now }
}, { timestamps: true, collection: 'tracking' });

TrackingSchema.index({ transport_id: 1, horodatage: -1 });

export default mongoose.model<ITracking>('Tracking', TrackingSchema);
