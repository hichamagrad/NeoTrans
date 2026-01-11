import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../src/models/User';
import Notification from '../src/models/Notification';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/neotrans';

const trigger = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');

        const email = 'client@alpha.ma';
        const user = await User.findOne({ email });

        if (!user) {
            console.error(`User ${email} not found`);
            process.exit(1);
        }

        const notification = new Notification({
            user_id: user._id,
            message: `Test Notification at ${new Date().toLocaleTimeString()}: Your transport #TR-999 has arrived.`,
            type: 'success',
            read: false
        });

        await notification.save();
        console.log(`Notification created for ${user.nom}`);
        console.log('Check your dashboard bell icon in 30 seconds (or refresh).');

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

trigger();
