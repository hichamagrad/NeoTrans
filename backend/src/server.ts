import app from './app';
import { connectMongoDB } from './config/db';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectMongoDB();

    app.listen(PORT, () => {
        console.log(`\n \t>> NeoTrans Server running on port ${PORT} << \n`);
    });
};

startServer();
