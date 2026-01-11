import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import authRoutes from './routes/auth.routes';
import transportRoutes from './routes/transport.routes';
import trackingRoutes from './routes/tracking.routes';

import vehicleRoutes from './routes/vehicle.routes';
import userRoutes from './routes/user.routes';
import invoiceRoutes from './routes/invoice.routes';
import notificationRoutes from './routes/notification.routes';
import incidentRoutes from './routes/incident.routes';

const app = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/transports', transportRoutes);
app.use('/api/tracking', trackingRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/users', userRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/incidents', incidentRoutes);

// Health Check
app.get('/', (req, res) => {
    res.json({ message: 'NeoTrans API is running', status: 'OK' });
});

export default app;
