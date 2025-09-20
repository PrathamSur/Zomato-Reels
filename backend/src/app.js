//creating server
//app.js
const dotenv = require('dotenv');
const cors=require('cors');
dotenv.config();

const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const foodRoutes = require('./routes/food.routes');
const foodPartnerRoutes = require('./routes/food-partner.routes');

const app = express();
app.use(cors({
    origin: 'http://localhost:5173', 
    credentials: true, // Allow cookies to be sent
}));

app.use(express.json());
app.use(cookieParser());
app.use('/api/auth', authRoutes);
app.use('/api/food', foodRoutes);
app.use('/api/foodpartner', foodPartnerRoutes);

// Test route

app.get('/', (req, res) => {
    res.send('Hello World!');
});




module.exports = app;
