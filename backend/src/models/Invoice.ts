import mongoose, { Schema, Document } from 'mongoose';

export interface IInvoice extends Document {
    code_facture: string;
    montant: number;
    date_emission: Date;
    date_echeance: Date;
    statut: 'payee' | 'en_attente' | 'en_retard';
    client_id: mongoose.Types.ObjectId;
    transport_id?: mongoose.Types.ObjectId;
}

const InvoiceSchema: Schema = new Schema({
    code_facture: { type: String, required: true, unique: true },
    montant: { type: Number, required: true },
    date_emission: { type: Date, default: Date.now },
    date_echeance: { type: Date, required: true },
    statut: { type: String, enum: ['payee', 'en_attente', 'en_retard'], default: 'en_attente' },
    client_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    transport_id: { type: Schema.Types.ObjectId, ref: 'Transport' }
});

export default mongoose.model<IInvoice>('Invoice', InvoiceSchema);
