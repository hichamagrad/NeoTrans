import { Request, Response } from 'express';
import User, { IUser } from '../models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { SyncService } from '../services/SyncService';

export const register = async (req: Request, res: Response) => {
    try {
        const { nom, email, mot_de_passe, role, telephone, adresse } = req.body;

        // Check availability
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'Email already exists' });

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(mot_de_passe, salt);

        // Create in Mongo
        const newUser = new User({
            nom,
            email,
            mot_de_passe: hashedPassword,
            role,
            telephone,
            adresse
        });

        const savedUser = await newUser.save();

        // Dual-Write to Neo4j
        // We do this asynchronously so we don't block the response, 
        // OR await it if strict consistency is required. 
        // Requirement says "Dual-write strategy", let's await to be safe for now or handle error.
        await SyncService.syncUser(savedUser);

        res.status(201).json({ message: 'User created successfully', userId: savedUser._id });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        console.log('Login Request Body:', req.body);
        const { email, mot_de_passe } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(mot_de_passe, user.mot_de_passe);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        // Generate JWT
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET || 'secret_key_change_me',
            { expiresIn: '1d' }
        );

        res.json({ token, user: { id: user._id, nom: user.nom, role: user.role } });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
