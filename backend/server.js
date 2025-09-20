//server.js
const app = require('./src/app');
const connectDB = require('./src/db/db');
const authRoutes = require('./src/routes/auth.routes');

// use dotenv
const dotenv = require('dotenv');
dotenv.config();


// Connect to the database
connectDB();

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});