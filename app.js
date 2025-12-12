const express = require('express');
const app = express();
const exerciseRoutes = require('./routes/exerciseRoutes');
const sessionRoutes = require('./routes/sessionRoutes');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

// Middleware
app.use(express.json()); 
app.use(logger); 

// Routes
app.use('/api/exercises', exerciseRoutes); 
app.use('/api/sessions', sessionRoutes);

// 404 Route Handler
app.use((req, res, next) => {
  res.status(404).json({ error: 'Route not found' });
});

// Centralized Error Handler 
app.use(errorHandler);

module.exports = app;