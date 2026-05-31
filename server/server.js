const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDatabase = require('./config/db');

// Instantiate App instance limits
const app = express();

// Set Up Middleware Rules Layer
app.use(cors({ origin: '*' })); // Permits global cross-origin resource requests
app.use(express.json());

// Set Up Application API Endpoints Route Mapping
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/transactions', require('./routes/transactionRoutes'));
app.use('/api/budgets', require('./routes/budgetRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

// Global Error Interception Fallback Routing
app.use((err, req, res, next) => {
  console.error('\x1b[31m💥 Server Internal Execution Collapse Error Trace:\x1b[0m', err.stack);
  res.status(500).json({ message: 'Operational processing failure encountered inside server node pipeline.' });
});

const APP_RUNTIME_PORT = process.env.PORT || 5002;

// Execute Network Port Sync Following Safe Database Connectivity
connectDatabase().then(() => {
  app.listen(APP_RUNTIME_PORT, () => {
    console.log(`\x1b[34m🚀 Bookkeeping Accounting Engine initialized on connection gateway port: ${APP_RUNTIME_PORT}\x1b[0m`);
  });
});