const express = require('express');
const db = require('../db');
const router = express.Router();

// GET all recipes
router.get('/', (req, res) => {
  db.query('SELECT * FROM recipes', (err, results) => {
    if (err) {
      console.error('Error fetching recipes:', err);
      return res.status(500).json({ error: 'Failed to fetch recipes' });
    }
    res.json(results);
  });
});

// Submit Recipe
router.post('/submit', (req, res) => {
  const { user_email, title, description } = req.body;

  db.query(
    'INSERT INTO recipes (user_email, title, description) VALUES (?, ?, ?)',
    [user_email, title, description],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.status(201).json({ message: 'Recipe submitted successfully' });
    }
  );
});

module.exports = router;