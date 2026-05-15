const express = require('express');
const router = express.Router();
const Flight = require('../models/Flight');
const City = require('../models/City'); // Moved to the top for better structure

// POST /api/flights - Create new flight (For Admin)
router.post('/', async (req, res) => {
    try {
        const { from_city, to_city, departure_time, arrival_time, price, seats_total } = req.body;

        // Convert dates to JS objects to zero out minutes/seconds for hour comparison
        const depTime = new Date(departure_time);
        depTime.setMinutes(0, 0, 0);

        const arrTime = new Date(arrival_time);
        arrTime.setMinutes(0, 0, 0);

        // 1. Departure Validation (One-hour rule)
        const departureConflict = await Flight.findOne({
            from_city,
            departure_time: { 
                $gte: depTime, 
                $lt: new Date(depTime.getTime() + 60 * 60 * 1000) 
            }
        });

        if (departureConflict) {
            return res.status(400).json({ message: "Another flight departs from this city at the same hour!" });
        }

        // 2. Arrival Validation (One-hour rule)
        const arrivalConflict = await Flight.findOne({
            to_city,
            arrival_time: { 
                $gte: arrTime, 
                $lt: new Date(arrTime.getTime() + 60 * 60 * 1000) 
            }
        });

        if (arrivalConflict) {
            return res.status(400).json({ message: "Another flight arrives at this city at the same hour!" });
        }

        const newFlight = new Flight({
            ...req.body,
            seats_available: seats_total // Initially all seats are available
        });

        await newFlight.save();
        res.status(201).json(newFlight);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// GET /api/flights/search - Search flights based on criteria
router.get('/search', async (req, res) => {
    try {
        const { from, to, date } = req.query;
        
        // Create start and end of the selected day to search within the whole 24h
        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);

        const flights = await Flight.find({
            from_city: from,
            to_city: to,
            departure_time: { $gte: startOfDay, $lte: endOfDay }
        }).populate('from_city to_city');

        res.json(flights);
    } catch (err) {
        res.status(500).json({ message: "Search error", error: err.message });
    }
});

// GET /api/flights/cities - Fetch list of all cities for the search dropdowns
router.get('/cities', async (req, res) => {
    try {
        const cities = await City.find().sort({ city_name: 1 });
        res.json(cities);
    } catch (err) {
        res.status(500).json({ message: "Error fetching cities" });
    }
});

// GET /api/flights - List all flights
router.get('/', async (req, res) => {
    try {
        const flights = await Flight.find().populate('from_city to_city');
        res.json(flights);
    } catch (err) {
        res.status(500).json({ message: "Error fetching flights" });
    }
});
// GET /api/flights/:id - Get single flight details for booking
router.get('/:id', async (req, res) => {
    try {
        const flight = await Flight.findById(req.params.id).populate('from_city to_city');
        if (!flight) return res.status(404).json({ message: "Flight not found" });
        res.json(flight);
    } catch (err) {
        res.status(500).json({ message: "Error fetching flight details" });
    }
});
module.exports = router;