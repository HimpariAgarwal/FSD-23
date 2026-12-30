
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Student Records REST API is Running!');
});

// Student routes
app.use('/students', studentRoutes);

// 404 route
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Connect database and start server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
        console.log(`Student API: http://localhost:${PORT}/students`);
    });
};

startServer();
