import connectToMongo from './db';
const express = require('express');
const cors = require('cors');


connectToMongo();
const app = express();
const port = 6900;

app.use(cors());
app.use(express.json());

// API routes
app.use('/api/auth', require('./routes/authRoutes').default);
app.use('/api/bookings', require('./routes/bookingRoutes').default);
// Add more routes for chat, notifications, etc.

import { Request, Response } from 'express';

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!');
});
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});