const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5099;

// Middleware
app.use(cors());
app.use(bodyParser.json());
mongoose.connect('mongodb://127.0.0.1:27017/wasteCollection', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => {
    console.log('MongoDB connected successfully');
})
.catch(err => {
    console.error('MongoDB connection error:', err);
});
// Define a schema and model for the bookingconst mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    name: { type: String, required: true },
    id: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    wasteType: { type: String, required: true },
    location: { type: String, required: true },
});

const Booking = mongoose.model('Booking', bookingSchema);



// Endpoint to handle form submission
app.post('/api/book', async (req, res) => {
    console.log('Incoming data:', req.body); // Log incoming data

    const { name, id, phone, address, wasteType, location } = req.body;

    const newBooking = new Booking({
        name,
        id,
        phone,
        address,
        wasteType,
        location,
    });

    try {
        await newBooking.save();
        res.status(201).json({ message: 'Booking saved successfully!' });
    } catch (error) {
        console.error('Error saving booking:', error); // Log the error
        res.status(500).json({ message: 'Error saving booking', error });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});