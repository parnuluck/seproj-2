import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

import authRouter from './routes/auth.js';
import tablesRouter from './routes/tables.js';

const app = express();

app.use(cors({
  origin: [
    'https://api-res.rinthecat.pro',
    'https://canteen.rinthecat.pro',
    'http://localhost:3000',
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());

// Health check (used by Docker HEALTHCHECK)
app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));

// Mount routers
app.use('/', authRouter);
app.use('/', tablesRouter);

// DB connect
mongoose.connect(process.env.DB)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));