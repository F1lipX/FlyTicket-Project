const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');

// POST /api/admin/login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        // 1. Szukamy admina w bazie [cite: 44-46]
        const admin = await Admin.findOne({ username });
        if (!admin) {
            return res.status(401).json({ message: "Nieprawidłowy login lub hasło" });
        }

        // 2. Porównujemy hasło z hashowanym w bazie 
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Nieprawidłowy login lub hasło" });
        }

        // 3. Sukces - w prawdziwym systemie wysłalibyśmy JWT, 
        // tutaj dla uproszczenia zwrócimy info o sukcesie
        res.json({ 
            message: "Zalogowano pomyślnie",
            admin: { username: admin.username } 
        });

    } catch (err) {
        res.status(500).json({ message: "Błąd serwera", error: err.message });
    }
});

module.exports = router;