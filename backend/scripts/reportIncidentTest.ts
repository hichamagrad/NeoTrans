import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../src/models/User';
import Transport from '../src/models/Transport';
import Incident from '../src/models/Incident';
import { reportIncident } from '../src/controllers/IncidentController'; // We will mock req/res
import { Request, Response } from 'express';

dotenv.config();
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/neotrans';

const testIncident = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');

        const chauffeur = await User.findOne({ email: 'ahmed@driver.ma' });
        const transport = await Transport.findOne({ statut: 'en_cours', chauffeur_id: chauffeur?._id });

        if (!transport || !chauffeur) {
            console.log('No active transport or chauffeur found to test.');
            process.exit(1);
        }

        console.log(`Testing Incident Report for Transport: ${transport.code_suivi} (${transport._id})`);

        // Create Incident manually first to check Model
        /*
        const newIncident = new Incident({
            transport_id: transport._id,
            chauffeur_id: chauffeur._id,
            type: 'retard',
            description: 'Manual Test Script Incident'
        });
        await newIncident.save();
        console.log('Manual Incident Saved');
        */

        // Now test Controller logic (Mocking Express)
        const req = {
            body: {
                transport_id: transport._id.toString(),
                type: 'retard',
                description: 'Controller Test Incident'
            },
            headers: {
                'user-id': chauffeur._id.toString()
            }
        } as unknown as Request;

        const res = {
            status: (code: number) => ({
                json: (data: any) => console.log(`Response ${code}:`, data)
            }),
            json: (data: any) => console.log('Response JSON:', data)
        } as unknown as Response;

        console.log('Calling reportIncident controller...');
        await reportIncident(req, res);

        process.exit(0);

    } catch (error) {
        console.error('TEST SCRIPT ERROR:', error);
        process.exit(1);
    }
};

testIncident();
