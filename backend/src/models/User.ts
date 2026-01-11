import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
    nom: string;
    email: string;
    mot_de_passe: string;
    role: 'admin' | 'chauffeur' | 'client';
    telephone?: string;
    adresse?: string;
}

const UserSchema: Schema = new Schema({
    nom: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    mot_de_passe: { type: String, required: true },
    role: { type: String, enum: ['admin', 'chauffeur', 'client'], required: true },
    telephone: { type: String },
    adresse: { type: String }
}, { timestamps: true, collection: 'utilisateur' });

export default mongoose.model<IUser>('User', UserSchema);
