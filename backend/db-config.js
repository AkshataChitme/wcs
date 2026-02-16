const mongoose = require('mongoose');

// Replace the URL with your MongoDB connection string, for example, from MongoDB Atlas
const dbURI = "mongodb://localhost:27017/wasteCollectionSystem"; // For local MongoDB
// For MongoDB Atlas, use something like:
// const dbURI = "mongodb+srv://yourUser:yourPassword@cluster0.mongodb.net/wasteCollectionSystem";

mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB!'))
    .catch(err => console.log('MongoDB connection error:', err));

module.exports = mongoose;
