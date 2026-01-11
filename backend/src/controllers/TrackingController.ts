import { Request, Response } from 'express';
import Tracking from '../models/Tracking';
import Transport from '../models/Transport';
import { getNeo4jSession } from '../config/db';

export const updatePosition = async (req: Request, res: Response) => {
    try {
        const { latitude, longitude, vitesse, transport_id } = req.body;

        // Validation
        const transport = await Transport.findById(transport_id);
        if (!transport) return res.status(404).json({ message: 'Transport not found' });
        if (transport.statut !== 'en_cours') {
            // In a real app we might want to restrict this, but for testing let's allow or warn
            // return res.status(400).json({ message: 'Transport is not in progress' });
        }

        // Save to Mongo
        const newTracking = new Tracking({
            transport_id,
            latitude,
            longitude,
            vitesse,
            horodatage: new Date()
        });
        await newTracking.save();

        // Dual-Write to Neo4j (Real-time update)
        // We update the Transport node with current location and create a history point?
        // Spec says: (Transport)-[:HAS_TRACKING]->(TrackingPoint)
        const session = getNeo4jSession();
        try {
            await session.run(
                `MATCH (t:Transport {transport_id: $transportId})
                 CREATE (tp:TrackingPoint {
                    latitude: $lat, 
                    longitude: $lng, 
                    timestamp: datetime() 
                 })
                 MERGE (t)-[:HAS_TRACKING]->(tp)
                 SET t.current_location = point({latitude: $lat, longitude: $lng})`,
                {
                    transportId: transport_id,
                    lat: latitude,
                    lng: longitude
                }
            );
        } catch (neoError) {
            console.error('Neo4j Sync Error (Tracking):', neoError);
        } finally {
            await session.close();
        }

        res.status(201).json({ message: 'Position updated' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

export const getTrackingHistory = async (req: Request, res: Response) => {
    try {
        const { transport_id } = req.params;
        const history = await Tracking.find({ transport_id }).sort({ horodatage: -1 }).limit(100);
        res.json(history);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
