import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [cities, setCities] = useState([]);
    const [fromCity, setFromCity] = useState('');
    const [toCity, setToCity] = useState('');
    const [date, setDate] = useState('');
    const [flights, setFlights] = useState([]);
    const [hasSearched, setHasSearched] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCities = async () => {
            const res = await axios.get('http://localhost:5000/api/flights/cities');
            setCities(res.data);
        };
        fetchCities();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.get(`http://localhost:5000/api/flights/search?from=${fromCity}&to=${toCity}&date=${date}`);
            setFlights(res.data);
            setHasSearched(true);
        } catch (err) {
            console.error("Search failed");
        }
    };

    return (
        <div className="home-page">
            <div className="search-section">
                <h2>✈️ Find Your Flight</h2>
                <form onSubmit={handleSearch} className="search-bar">
                    <select value={fromCity} onChange={(e) => setFromCity(e.target.value)} required>
                        <option value="">From...</option>
                        {cities.map(c => <option key={c._id} value={c._id}>{c.city_name}</option>)}
                    </select>
                    <select value={toCity} onChange={(e) => setToCity(e.target.value)} required>
                        <option value="">To...</option>
                        {cities.map(c => <option key={c._id} value={c._id}>{c.city_name}</option>)}
                    </select>
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                    <button type="submit">Search</button>
                </form>
            </div>

            <div className="results-section">
                {hasSearched && flights.length === 0 && <p>No flights found for this date.</p>}
                {flights.map(flight => (
                    <div key={flight._id} className="flight-card">
                        <div>
                            <h4>{flight.from_city.city_name} ➔ {flight.to_city.city_name}</h4>
                            <p>Departure: {new Date(flight.departure_time).toLocaleString()}</p>
                            <p>Price: ${flight.price}</p>
                        </div>
                        <button onClick={() => navigate(`/book/${flight._id}`)}>Book Now</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;