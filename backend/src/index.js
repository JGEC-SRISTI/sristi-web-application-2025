import express from 'express';
import cors from 'cors';
import { env } from './env.js';

const app = express();
const PORT = env.PORT;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Hello from Express backend!' });
});

app.listen(PORT, () => {
    console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
