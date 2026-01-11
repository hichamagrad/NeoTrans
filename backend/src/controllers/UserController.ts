import { Request, Response } from 'express';
import User from '../models/User';
import { SyncService } from '../services/SyncService';

export const getUsers = async (req: Request, res: Response) => {
    try {
        const { role } = req.query;
        let query: any = {};
        if (role) query.role = role;

        const users = await User.find(query).select('-mot_de_passe');
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

export const createUser = async (req: Request, res: Response) => {
    try {
        const { nom, email, mot_de_passe, role, telephone, adresse } = req.body;

        if (!nom || !email || !mot_de_passe || !role) {
            return res.status(400).json({ message: 'Veuillez remplir les champs obligatoires' });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'Cet email est déjà utilisé' });
        }

        const newUser = new User({
            nom,
            email,
            mot_de_passe, // Plain text for demo, should be hashed
            role,
            telephone,
            adresse
        });

        await newUser.save();

        // Sync to Neo4j
        await SyncService.syncUser(newUser);

        res.status(201).json(newUser);
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ message: 'Erreur serveur lors de la création de l\'utilisateur' });
    }
};
