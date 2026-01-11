import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../../src/models/User';
import Vehicule from '../../src/models/Vehicule';
import Transport from '../../src/models/Transport';
import Colis from '../../src/models/Colis';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/neotrans';

const seedData = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB for Seeding...');

        // Clear existing
        await User.deleteMany({});
        await Vehicule.deleteMany({});
        await Transport.deleteMany({});
        await Colis.deleteMany({});

        console.log('Cleared existing data.');

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('123456', salt);

        // 1. Users
        const admin = new User({
            nom: 'Admin Principal', email: 'admin@neotrans.ma', mot_de_passe: hashedPassword, role: 'admin', telephone: '0600000000', adresse: 'Casablanca, Siege'
        });
        const client = new User({
            nom: 'Société Alpha', email: 'client@alpha.ma', mot_de_passe: hashedPassword, role: 'client', telephone: '0522000000', adresse: 'Zone Industrielle, Tanger'
        });
        const driver = new User({
            nom: 'Ahmed Le Chauffeur', email: 'ahmed@driver.ma', mot_de_passe: hashedPassword, role: 'chauffeur', telephone: '0611111111', adresse: 'Rabat, Agdal'
        });

        await Promise.all([admin.save(), client.save(), driver.save()]);
        console.log('Users seeded');

        // 2. Vehicles
        const truck = new Vehicule({ immatriculation: '12345-A-6', type: 'Camion', capacite: 1000, kilometrage: 50000, statut: 'disponible' });
        const van = new Vehicule({ immatriculation: '67890-B-1', type: 'Van', capacite: 500, kilometrage: 20000, statut: 'en_mission' });

        await Promise.all([truck.save(), van.save()]);
        console.log('Vehicles seeded');

        // 3. Transport
        const transport = new Transport({
            code_suivi: 'TR-2024-001',
            type_transport: 'Standard',
            statut: 'en_cours',
            date_depart: new Date(),
            date_arrivee_prevue: new Date(new Date().getTime() + 24 * 60 * 60 * 1000), // +1 day
            client_id: client._id,
            chauffeur_id: driver._id,
            vehicule_id: truck._id
        });
        await transport.save();
        console.log('Transport seeded');

        // 4. Colis
        const colis = new Colis({
            code_suivi: 'TR-2024-001',
            description: 'Electroniques Fragiles',
            poids: 50.5,
            volume: 2.0,
            valeur: 15000,
            type_marchandise: 'Electronique',
            expediteur_id: client._id,
            transport_id: transport._id
        });
        await colis.save();
        console.log('Colis seeded');

        console.log('MongoDB Seeding Complete.');
        process.exit(0);

    } catch (error) {
        console.error('Seeding Error:', error);
        process.exit(1);
    }
};

seedData();
