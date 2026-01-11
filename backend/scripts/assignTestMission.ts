import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../src/models/User';
import Transport from '../src/models/Transport';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/neotrans';

const assignTransport = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');

        const chauffeur = await User.findOne({ email: 'ahmed@driver.ma' });
        if (!chauffeur) {
            console.error('Chauffeur not found');
            process.exit(1);
        }

        const client = await User.findOne({ email: 'client@alpha.ma' });

        // Create a new transport for testing
        const transport = new Transport({
            code_suivi: `TEST-MSN-${Date.now()}`,
            type_transport: 'Test Mission',
            statut: 'assigne',
            date_depart: new Date(),
            date_arrivee_prevue: new Date(Date.now() + 86400000),
            client_id: client?._id,
            chauffeur_id: chauffeur._id,
            itineraire_id: null
        });

        await transport.save();
        console.log(`Transport ${transport.code_suivi} assigned to ${chauffeur.nom}`);

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

assignTransport();
