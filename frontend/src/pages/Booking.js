import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Booking = () => {
    const { flightId } = useParams(); // Retrieves flight ID from the URL
    const navigate = useNavigate();
    const [flight, setFlight] = useState(null);
    const [passenger, setPassenger] = useState({ firstName: '', lastName: '', identityNumber: '' });

    useEffect(() => {
        const fetchFlight = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/flights/${flightId}`);
                setFlight(res.data);
            } catch (err) {
                console.error("Error fetching flight details");
            }
        };
        fetchFlight();
    }, [flightId]);

    const handleBook = async (e) => {
        e.preventDefault();
        try {
            // Send POST request to your backend to create a ticket
            await axios.post('http://localhost:5000/api/tickets', {
                flight_id: flightId,
                passenger_name: passenger.firstName,
                passenger_surname: passenger.lastName,
                identity_number: passenger.identityNumber
            });
            
            alert(`Success! Ticket booked for ${passenger.firstName} ${passenger.lastName}.`);
            navigate('/'); // Return to home page after success
        } catch (err) {
            // Catch errors (e.g., no available seats)
            alert(err.response?.data?.message || "Booking failed. Please try again.");
        }
    };

    if (!flight) return <div className="loading">Loading flight details...</div>;

    return (
        <div className="booking-container">
            <div className="booking-card">
                <h2>🎫 Book Your Ticket</h2>
                
                <div className="flight-summary">
                    <h3>{flight.from_city.city_name} ➔ {flight.to_city.city_name}</h3>
                    <p><strong>Date:</strong> {new Date(flight.departure_time).toLocaleString()}</p>
                    <p><strong>Price:</strong> ${flight.price}</p>
                </div>

                <form onSubmit={handleBook} className="booking-form">
                    <input type="text" placeholder="First Name" required onChange={e => setPassenger({...passenger, firstName: e.target.value})} />
                    <input type="text" placeholder="Last Name" required onChange={e => setPassenger({...passenger, lastName: e.target.value})} />
                    <input type="text" placeholder="Identity / Passport Number" required onChange={e => setPassenger({...passenger, identityNumber: e.target.value})} />
                    <button type="submit">Confirm Purchase</button>
                </form>
            </div>
        </div>
    );
};

export default Booking;