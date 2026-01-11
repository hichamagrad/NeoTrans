import { Request, Response } from 'express';
import Incident from '../models/Incident';
import Transport from '../models/Transport';
import { createNotification } from './NotificationController';

export const reportIncident = async (req: Request, res: Response) => {
    try {
        const { transport_id, type, description } = req.body;
        // Mocking user from header until middleware is fully checked
        const chauffeur_id = req.headers['user-id'];

        if (!chauffeur_id) return res.status(401).json({ message: 'Unauthorized' });

        const newIncident = new Incident({
            transport_id,
            chauffeur_id,
            type,
            description
        });

        await newIncident.save();

        // Update Transport Status to 'incident'
        const transport = await Transport.findById(transport_id);
        if (transport) {
            transport.statut = 'incident';
            await transport.save();

            // Notify the client
            await createNotification(
                transport.client_id.toString(),
                `Incident Reported for #${transport.code_suivi}: ${type}`,
                'error'
            );
        }

        res.status(201).json(newIncident);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
