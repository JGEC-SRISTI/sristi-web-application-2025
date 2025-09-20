import express from 'express';
import cors from 'cors';

import { env } from './env.js';
import connectToDB from './lib/db.js';
import dotenv from 'dotenv';
import authRoutes from './routes/user/auth/userRoutes.js';
import eventRoutes from './routes/user/event/userEventRouter.js';
import cookieParser from 'cookie-parser';

dotenv.config({ path: '.env.local' });
console.log('Cloudinary Config:', {
    name: process.env.CLOUDINARY_CLOUD_NAME,
    key: process.env.CLOUDINARY_API_KEY ? '✅ Loaded' : '❌ Missing',
    secret: process.env.CLOUDINARY_API_SECRET ? '✅ Loaded' : '❌ Missing',
});
const app = express();
const PORT = env.PORT;
connectToDB();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
    res.json({ message: 'Hello from Express backend!' });
});

app.use('/api', authRoutes);
app.use('/api/events', eventRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
