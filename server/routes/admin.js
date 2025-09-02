// routes/admin.js
import express from 'express';
import db from '../db.js';

const router = express.Router();

// Get all recipes
router.get('/recipes', (req, res) => {
  db.query('SELECT * FROM recipes', (err, results) => {
    if (err) return res.status(500).json({ message: 'Error fetching recipes' });
    res.json(results);
  });
});

// Approve a recipe
router.put('/recipes/approve/:id', (req, res) => {
  const recipeId = req.params.id;
  db.query('UPDATE recipes SET status = "approved" WHERE id = ?', [recipeId], (err) => {
    if (err) return res.status(500).json({ message: 'Error approving recipe' });
    res.json({ message: 'Recipe approved' });
  });
});

// Delete a recipe
router.delete('/recipes/delete/:id', (req, res) => {
  const recipeId = req.params.id;
  db.query('DELETE FROM recipes WHERE id = ?', [recipeId], (err) => {
    if (err) return res.status(500).json({ message: 'Error deleting recipe' });
    res.json({ message: 'Recipe deleted' });
  });
});

// Get all users
router.get('/users', (req, res) => {
  db.query('SELECT name, email FROM users WHERE isAdmin = 0', (err, results) => {
    if (err) return res.status(500).json({ message: 'Error fetching users' });
    res.json(results);
  });
});

export default router;
