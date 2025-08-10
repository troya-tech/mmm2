const express = require('express');
const router = express.Router();

// Get all items
router.get('/', (req, res) => {
  res.json({
    items: [
      { id: 1, name: 'Item 1', description: 'First item' },
      { id: 2, name: 'Item 2', description: 'Second item' }
    ]
  });
});

// Create a new item
router.post('/', (req, res) => {
  const { name, description } = req.body;
  
  if (!name || !description) {
    return res.status(400).json({
      error: 'Name and description are required'
    });
  }
  
  const newItem = {
    id: Date.now(),
    name,
    description,
    createdAt: new Date().toISOString()
  };
  
  res.status(201).json(newItem);
});

module.exports = router;
