const mongoose = require('./db-config'); // Import the DB configuration

// User Schema (for customer and admin)
const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['customer', 'admin'], required: true }
});

const User = mongoose.model('User', userSchema);

// Waste Request Schema
const wasteRequestSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    wasteAmount: { type: Number, required: true },
    wasteType: { type: String, enum: ['organic', 'plastic', 'metal'], required: true },
    address: { type: String, required: true },
    status: { type: String, default: 'Pending' } // Pending, Collected, etc.
});

const WasteRequest = mongoose.model('WasteRequest', wasteRequestSchema);

module.exports = { User, WasteRequest };
