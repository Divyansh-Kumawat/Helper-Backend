const connectToMongo = require('./db');
const express = require('express');
const cors = require('cors');

connectToMongo();
const app = express();
const port = 6900;

app.use(cors());
app.use(express.json());
// app.use('/uploads', (req, res, next) => {
//   res.header('Access-Control-Allow-Origin', '*');
//   next();
// }, express.static(path.join(__dirname, 'uploads')));

// API routes
app.use('/api/user/auth', require('./routes/userAuthRoutes'));
app.use('/api/helper/auth', require('./routes/helperAuthRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
// Add more routes for chat, notifications, etc.

app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});
