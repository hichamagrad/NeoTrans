import mongoose from 'mongoose';
import User from '../models/User';
import Vehicule from '../models/Vehicule';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import path from 'path';

// Adjust path to .env
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const seed = async () => {
    try {
        const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/neotrans';
        await mongoose.connect(mongoUri);
        console.log(`MongoDB Connected to ${mongoUri}`);

        // 1. Seed Admin
        const email = 'admin@neotrans.ma';
        let admin = await User.findOne({ email });

        const salt = await bcrypt.genSalt(10);
        const getHash = async (pwd: string) => await bcrypt.hash(pwd, salt);

        if (!admin) {
            console.log('Creating Admin...');
            await User.create({
                nom: 'Admin Principal',
                email,
                mot_de_passe: await getHash('password123'),
                role: 'admin',
                telephone: '+212600000000',
                adresse: 'Siège NeoTrans, Casablanca'
            });
            console.log('Admin created.');
        } else {
            console.log('Admin exists. resetting password...');
            admin.mot_de_passe = await getHash('password123');
            await admin.save();
        }

        // 2. Seed Drivers
        const drivers = [
            { nom: 'Jean Dupont', email: 'jean.dupont@neotrans.ma', tel: '+33 6 12 34 56 78', adr: 'Lyon, FR' },
            { nom: 'Marie Martin', email: 'marie.martin@neotrans.ma', tel: '+33 6 98 76 54 32', adr: 'Paris, FR' },
            { nom: 'Pierre Laurent', email: 'pierre.laurent@neotrans.ma', tel: '+33 6 45 67 89 01', adr: 'Marseille, FR' },
            { nom: 'Sophie Blanc', email: 'sophie.blanc@neotrans.ma', tel: '+33 6 23 45 67 89', adr: 'Nantes, FR' },
            { nom: 'Luc Moreau', email: 'luc.moreau@neotrans.ma', tel: '+33 6 87 65 43 21', adr: 'Lille, FR' },
            { nom: 'Emma Dubois', email: 'emma.dubois@neotrans.ma', tel: '+33 6 34 56 78 90', adr: 'Bordeaux, FR' },
        ];

        for (const d of drivers) {
            const exists = await User.findOne({ email: d.email });
            if (!exists) {
                await User.create({
                    nom: d.nom,
                    email: d.email,
                    mot_de_passe: await getHash('password123'),
                    role: 'chauffeur',
                    telephone: d.tel,
                    adresse: d.adr
                });
                console.log(`Driver created: ${d.nom}`);
            }
        }

        // 3. Seed Vehicles
        const vehicles = [
            { immatriculation: 'FR-456-AB', type: 'Renault Trucks T', statut: 'en_mission', capacite: 20000, kilometrage: 120000 },
            { immatriculation: 'FR-789-CD', type: 'Volvo FH16', statut: 'disponible', capacite: 22000, kilometrage: 45000 },
            { immatriculation: 'FR-321-EF', type: 'Scania R500', statut: 'en_maintenance', capacite: 21000, kilometrage: 210000 },
            { immatriculation: 'FR-654-GH', type: 'Mercedes Actros', statut: 'en_mission', capacite: 19000, kilometrage: 85000 },
            { immatriculation: 'FR-987-IJ', type: 'MAN TGX', statut: 'disponible', capacite: 20500, kilometrage: 156000 },
            { immatriculation: 'FR-147-KL', type: 'DAF XF', statut: 'disponible', capacite: 18000, kilometrage: 32000 },
        ];

        for (const v of vehicles) {
            const exists = await Vehicule.findOne({ immatriculation: v.immatriculation });
            if (!exists) {
                await Vehicule.create(v);
                console.log(`Vehicle created: ${v.immatriculation}`);
            }
        }

        console.log('Seeding completed successfully.');
        process.exit(0);

    } catch (err) {
        console.error('Seeding error:', err);
        process.exit(1);
    }
};

seed();
