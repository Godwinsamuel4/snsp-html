// Simple Express server to handle email sending for flight requests
const express = require('express');
const path = require('path');
const handleFlightRequest = require('./api/send-flight-request.js');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.static('.'));

// API endpoint for flight requests
app.post('/api/send-flight-request', handleFlightRequest);

// Serve static files
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});