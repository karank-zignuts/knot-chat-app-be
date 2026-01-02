import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import { errorHandler } from './middlewares/error.middleware';

import mainRoutes from './routes';

const app = express();

app.use(cors({ origin: true, credentials: true }))
app.use(express.json());
app.use(cookieParser())

// Routes
app.use('/api', mainRoutes);

app.use(errorHandler)

export default app;
