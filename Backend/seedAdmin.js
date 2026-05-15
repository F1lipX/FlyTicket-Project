const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
require('dotenv').config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        // Czyścimy starych adminów (opcjonalnie)
        await Admin.deleteMany({});

        const hashedPassword = await bcrypt.hash("admin123", 10); // Proste hasło [cite: 21]
        
        const newAdmin = new Admin({
            username: "admin",
            password: hashedPassword
        });

        await newAdmin.save();
        console.log("✅ Konto admina stworzone! Login: admin, Hasło: admin123");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

createAdmin();