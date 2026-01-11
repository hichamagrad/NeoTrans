import { Request, Response } from 'express';
import Invoice from '../models/Invoice';

export const getClientInvoices = async (req: Request, res: Response) => {
    try {
        const { client_id } = req.query;
        // Basic filtering for security in a real app would check req.user vs client_id
        if (!client_id) return res.status(400).json({ message: 'Client ID required' });

        const invoices = await Invoice.find({ client_id }).sort({ date_emission: -1 });
        res.json(invoices);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

export const createInvoice = async (req: Request, res: Response) => {
    try {
        const { code_facture, montant, date_echeance, client_id, transport_id } = req.body;

        const newInvoice = new Invoice({
            code_facture,
            montant,
            date_echeance,
            client_id,
            transport_id
        });

        const savedInvoice = await newInvoice.save();
        res.status(201).json(savedInvoice);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
