import express from 'express';
import cors from 'cors';

import { env } from './env.js';
import connectToDB from './lib/db.js';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const app = express();
const PORT = env.PORT;
connectToDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Hello from Express backend!' });
});

app.listen(PORT, () => {
    console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
