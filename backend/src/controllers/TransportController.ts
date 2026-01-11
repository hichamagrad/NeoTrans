import { Request, Response } from 'express';
import Transport, { ITransport } from '../models/Transport';
import Colis from '../models/Colis';
import { SyncService } from '../services/SyncService';
import { createNotification } from './NotificationController';
import mongoose from 'mongoose';

// Create Transport (Client)
export const createTransport = async (req: Request, res: Response) => {
    try {
        const { type_transport, colis_details, date_depart, date_arrivee_prevue } = req.body;
        // Assuming user id is in req.user set by Auth Middleware (need to implement middleware)
        // For now, let's assume it's passed or mocked. TO DO: Middleware.
        const client_id = req.headers['user-id']; // Temporary until middleware

        if (!client_id) return res.status(401).json({ message: 'Unauthorized' });

        const code_suivi = `TR-${Date.now()}`;

        const newTransport = new Transport({
            code_suivi,
            type_transport,
            statut: 'en_attente',
            date_depart,
            date_arrivee_prevue,
            client_id
        });

        const savedTransport = await newTransport.save();

        if (colis_details) {
            const newColis = new Colis({
                ...colis_details,
                code_suivi,
                transport_id: savedTransport._id,
                expediteur_id: client_id
            });
            await newColis.save();
        }

        // Dual Write
        await SyncService.syncTransport(savedTransport);

        res.status(201).json(savedTransport);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Assign Driver (Admin)
export const assignDriver = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { chauffeur_id, vehicule_id } = req.body;

        const transport = await Transport.findById(id);
        if (!transport) return res.status(404).json({ message: 'Transport not found' });

        transport.chauffeur_id = chauffeur_id;
        transport.vehicule_id = vehicule_id;
        transport.statut = 'assigne';

        const updatedTransport = await transport.save();

        // Dual Write
        await SyncService.syncAssignment(updatedTransport);

        res.json(updatedTransport);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Get All Transports (Admin/Client filter)
export const getTransports = async (req: Request, res: Response) => {
    try {
        // Simple filter implementation
        const { statut, client_id, chauffeur_id } = req.query;
        let query: any = {};
        if (statut) query.statut = statut;
        if (client_id) query.client_id = client_id;
        if (chauffeur_id) query.chauffeur_id = chauffeur_id;

        const transports = await Transport.find(query)
            .populate('client_id', 'nom email role')
            .populate('chauffeur_id', 'nom email role')
            .populate('vehicule_id');

        res.json(transports);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Update Transport Status (Chauffeur)
export const updateStatus = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { statut } = req.body; // 'en_cours', 'livre'

        const transport = await Transport.findById(id);
        if (!transport) return res.status(404).json({ message: 'Transport not found' });

        transport.statut = statut;
        if (statut === 'livre') {
            transport.date_arrivee_reelle = new Date();
        }

        await transport.save();

        if (statut === 'livre') {
            // Notify the client
            if (transport.client_id) {
                await createNotification(
                    transport.client_id.toString(),
                    `Transport #${transport.code_suivi} has been delivered!`,
                    'success'
                );
            }
        }

        res.json(transport);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
