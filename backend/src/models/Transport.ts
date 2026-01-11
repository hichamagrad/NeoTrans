import mongoose, { Schema, Document } from 'mongoose';

export interface ITransport extends Document {
    code_suivi: string;
    type_transport: string;
    statut: 'en_attente' | 'assigne' | 'en_cours' | 'livre' | 'incident';
    date_depart?: Date;
    date_arrivee_prevue?: Date;
    date_arrivee_reelle?: Date;
    client_id: mongoose.Types.ObjectId;
    chauffeur_id?: mongoose.Types.ObjectId;
    vehicule_id?: mongoose.Types.ObjectId;
    itineraire_id?: mongoose.Types.ObjectId;
}

const TransportSchema: Schema = new Schema({
    code_suivi: { type: String, required: true, unique: true },
    type_transport: { type: String, required: true },
    statut: { type: String, enum: ['en_attente', 'assigne', 'en_cours', 'livre', 'incident'], default: 'en_attente' },
    date_depart: { type: Date },
    date_arrivee_prevue: { type: Date },
    date_arrivee_reelle: { type: Date },
    client_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    chauffeur_id: { type: Schema.Types.ObjectId, ref: 'User' },
    vehicule_id: { type: Schema.Types.ObjectId, ref: 'Vehicule' },
    itineraire_id: { type: Schema.Types.ObjectId, ref: 'Itineraire' }
}, { timestamps: true, collection: 'transport' });

// Indexes
TransportSchema.index({ code_suivi: 1 });
TransportSchema.index({ statut: 1 });

export default mongoose.model<ITransport>('Transport', TransportSchema);
