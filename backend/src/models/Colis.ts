import mongoose, { Schema, Document } from 'mongoose';

export interface IColis extends Document {
    code_suivi: string; // Match transport code or separate? Unified in spec usually.
    description: string;
    poids: number;
    volume: number;
    valeur: number;
    type_marchandise: string;
    expediteur_id: mongoose.Types.ObjectId; // User/Client
    destinataire_id: mongoose.Types.ObjectId; // User/Client or just info
    transport_id: mongoose.Types.ObjectId;
}

const ColisSchema: Schema = new Schema({
    code_suivi: { type: String, required: true },
    description: { type: String },
    poids: { type: Number },
    volume: { type: Number },
    valeur: { type: Number },
    type_marchandise: { type: String },
    expediteur_id: { type: Schema.Types.ObjectId, ref: 'User' },
    destinataire_id: { type: Schema.Types.ObjectId, ref: 'User' },
    transport_id: { type: Schema.Types.ObjectId, ref: 'Transport' }
}, { timestamps: true, collection: 'colis' });

export default mongoose.model<IColis>('Colis', ColisSchema);
