import mongoose, { Schema, Document } from 'mongoose';

export interface IVehicule extends Document {
    immatriculation: string;
    type: string;
    capacite: number;
    kilometrage: number;
    statut: 'disponible' | 'en_maintenance' | 'en_mission';
    derniere_revision?: Date;
}

const VehiculeSchema: Schema = new Schema({
    immatriculation: { type: String, required: true, unique: true },
    type: { type: String, required: true },
    capacite: { type: Number, required: true },
    kilometrage: { type: Number, required: true },
    statut: { type: String, enum: ['disponible', 'en_maintenance', 'en_mission'], default: 'disponible' },
    derniere_revision: { type: Date }
}, { timestamps: true, collection: 'vehicule' });

export default mongoose.model<IVehicule>('Vehicule', VehiculeSchema);
