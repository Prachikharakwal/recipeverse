import express from 'express';
import db from '../db.js';               // Make sure db.js is also ES module
import sendMail from '../utils/sendMail.js'; // Must include extension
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


// Inside your recipe submission handler:


// Submit a new recipe
router.post('/submit', async (req, res) => {
  const { user_email, title, description } = req.body;

  console.log('Received body:', req.body);  // Debug: see incoming data

  if (!user_email || !title || !description) {
    console.log('Validation failed: Missing fields');
    return res.status(400).json({ message: 'All fields are required' });
  }

  const sql = 'INSERT INTO recipes (user_email, title, description) VALUES (?, ?, ?)';
  const values = [user_email, title, description];

  db.query(sql, values, async (err, result) => {
    if (err) {
      console.error('Error inserting recipe:', err);  // Detailed error log
      return res.status(500).json({ message: 'Database error', error: err.message });
    }

    console.log('Insert success:', result);

    // ✅ Send email inside callback after successful insert
    try {
      await sendMail(
        "New Recipe Submission on RecipeVerse",
        `<h3>New Recipe Submitted</h3>
         <p><strong>From:</strong> ${user_email}</p>
         <p><strong>Title:</strong> ${title}</p>
         <p><strong>Description:</strong> ${description}</p>`
      );
    } catch (emailErr) {
      console.error("Email sending failed:", emailErr.message);
    }

    res.status(201).json({ message: 'Recipe submitted successfully' });
  });
});

export default router;

