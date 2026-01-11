import { Request, Response } from 'express';
import Vehicule from '../models/Vehicule';

export const getVehicles = async (req: Request, res: Response) => {
    try {
        const vehicles = await Vehicule.find();
        res.json(vehicles);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

export const createVehicle = async (req: Request, res: Response) => {
    try {
        const newVehicle = new Vehicule(req.body);
        const savedVehicle = await newVehicle.save();
        res.status(201).json(savedVehicle);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
