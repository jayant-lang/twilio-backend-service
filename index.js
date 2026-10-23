const express = require('express');
const connectDB = require('./database/connection');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware to parse JSON requests
app.use(express.json());

// Import OTP routes
const otpRoutes = require('./routes/otpRoutes');

// Use OTP routes with prefix /api/otp
app.use('/api/otp', otpRoutes);

// Test route for checking server status
app.get('/test', (req, res) => {
  res.send('Hello Test');
});

const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
