import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import recipeRoutes from './routes/recipes.js';  // Make sure this file uses ES module
import authRoutes from './routes/auth.js';       // Also ES module
import adminRoutes from './routes/admin.js';
     // Also ES module
import db from './db.js';                         // Database connection


const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Test route
app.get('/', (req, res) => {
  res.send('RecipeVerse server is running!');
});

// Routes
app.use('/api/recipes', recipeRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);  // If you have admin APIs

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server started on http://localhost:${PORT}`);
});
