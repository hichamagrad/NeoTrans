import mongoose, { Schema, Document } from 'mongoose';

export interface IEvenement extends Document {
    event_id: string; // e.g. EVT-123
    type_evenement: 'incident' | 'retard' | 'pause' | 'livraison';
    description: string;
    transport_id: mongoose.Types.ObjectId;
    horodatage: Date;
}

const EvenementSchema: Schema = new Schema({
    event_id: { type: String, required: true, unique: true },
    type_evenement: { type: String, required: true },
    description: { type: String, required: true },
    transport_id: { type: Schema.Types.ObjectId, ref: 'Transport', required: true },
    horodatage: { type: Date, default: Date.now }
}, { timestamps: true, collection: 'evenement' });

export default mongoose.model<IEvenement>('Evenement', EvenementSchema);
