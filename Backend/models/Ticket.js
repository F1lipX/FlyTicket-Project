const mongoose = require('mongoose');

const TicketSchema = new mongoose.Schema({
    passenger_name: { type: String, required: true },
    passenger_surname: { type: String, required: true },
    identity_number: { type: String, required: true }, // Changed from email to identity number
    flight_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Flight', required: true },
    seat_number: { type: String } // Optional: For future seat assignment feature
});

module.exports = mongoose.model('Ticket', TicketSchema);