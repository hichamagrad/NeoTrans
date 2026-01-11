import mongoose, { Schema, Document } from 'mongoose';

export interface IIncident extends Document {
    transport_id: mongoose.Types.ObjectId;
    chauffeur_id: mongoose.Types.ObjectId;
    type: 'panne' | 'accident' | 'retard' | 'autre';
    description: string;
    date: Date;
    resolu: boolean;
}

const IncidentSchema: Schema = new Schema({
    transport_id: { type: Schema.Types.ObjectId, ref: 'Transport', required: true },
    chauffeur_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['panne', 'accident', 'retard', 'autre'], required: true },
    description: { type: String, required: true },
    date: { type: Date, default: Date.now },
    resolu: { type: Boolean, default: false }
});

export default mongoose.model<IIncident>('Incident', IncidentSchema);
