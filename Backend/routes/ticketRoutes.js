const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');
const Flight = require('../models/Flight');

// POST /api/tickets - Book a ticket
router.post('/', async (req, res) => {
    try {
        const { flight_id } = req.body; // Extract flight ID to check availability

        // Check if there are available seats
        const flight = await Flight.findById(flight_id);
        if (!flight || flight.seats_available <= 0) {
            return res.status(400).json({ message: "No available seats for this flight!" });
        }

        // Create new ticket with data from frontend (name, surname, identity_number)
        const newTicket = new Ticket(req.body);
        await newTicket.save();

        // Decrease the number of available seats
        flight.seats_available -= 1;
        await flight.save();

        res.status(201).json(newTicket); // Booking confirmation
    } catch (err) {
        // Now it will show the English error if something is still wrong in the Database schema
        res.status(500).json({ message: "Booking error", error: err.message });
    }
});

// GET /api/tickets/:id - List of user's tickets
router.get('/:id', async (req, res) => {
    try {
        const tickets = await Ticket.find({ identity_number: req.params.id }).populate('flight_id');
        res.json(tickets);
    } catch (err) {
        res.status(500).json({ message: "Error fetching tickets", error: err.message });
    }
});

module.exports = router;