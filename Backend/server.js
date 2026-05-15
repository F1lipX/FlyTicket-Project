const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import Routes
const flightRoutes = require('./routes/flightRoutes');
const ticketRoutes = require('./routes/ticketRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

// Middleware
// Explicitly allowing CORS to prevent connection issues with React
app.use(cors()); 
app.use(express.json()); 

// API Routes Registration
app.use('/api/flights', flightRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/admin', adminRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ Connected to MongoDB successfully"))
    .catch(err => console.error("❌ MongoDB connection error:", err));

// Health Check Endpoint
app.get('/', (req, res) => {
    res.send("FlyTicket Server is running correctly!");
});

// Port Configuration
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});