import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Admin = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [cities, setCities] = useState([]);
    
    // Flight Form State
    const [flightData, setFlightData] = useState({
        from_city: '', to_city: '', departure_time: '', arrival_time: '', price: '', seats_total: ''
    });

    useEffect(() => {
        const fetchCities = async () => {
            const res = await axios.get('http://localhost:5000/api/flights/cities');
            setCities(res.data);
        };
        fetchCities();
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/admin/login', { username, password });
            setIsLoggedIn(true);
            alert("Login Successful");
        } catch (err) {
            alert("Invalid Credentials");
        }
    };

    const handleAddFlight = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/flights', flightData);
            alert("Flight Added Successfully!");
        } catch (err) {
            alert(err.response?.data?.message || "Error adding flight");
        }
    };

    if (!isLoggedIn) {
        return (
            <div className="admin-login-container">
                <form className="login-card" onSubmit={handleLogin}>
                    <h2>Admin Access</h2>
                    <input type="text" placeholder="Username" onChange={e => setUsername(e.target.value)} required />
                    <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} required />
                    <button type="submit">Login</button>
                </form>
            </div>
        );
    }

    return (
        <div className="admin-dashboard">
            <h2>Flight Management</h2>
            <form className="add-flight-form" onSubmit={handleAddFlight}>
                <h3>Add New Flight</h3>
                <select onChange={e => setFlightData({...flightData, from_city: e.target.value})} required>
                    <option value="">Departure City</option>
                    {cities.map(c => <option key={c._id} value={c._id}>{c.city_name}</option>)}
                </select>
                <select onChange={e => setFlightData({...flightData, to_city: e.target.value})} required>
                    <option value="">Arrival City</option>
                    {cities.map(c => <option key={c._id} value={c._id}>{c.city_name}</option>)}
                </select>
                <label>Departure Time:</label>
                <input type="datetime-local" onChange={e => setFlightData({...flightData, departure_time: e.target.value})} required />
                <label>Arrival Time:</label>
                <input type="datetime-local" onChange={e => setFlightData({...flightData, arrival_time: e.target.value})} required />
                <input type="number" placeholder="Price ($)" onChange={e => setFlightData({...flightData, price: e.target.value})} required />
                <input type="number" placeholder="Total Seats" onChange={e => setFlightData({...flightData, seats_total: e.target.value})} required />
                <button type="submit">Create Flight</button>
            </form>
        </div>
    );
};

export default Admin;