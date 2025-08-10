const express = require('express');
const router = express.Router();

// Basic route
router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to MMM2 API',
    status: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Health check route
router.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
