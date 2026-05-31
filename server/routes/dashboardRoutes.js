const express = require('express');
const router = express.Router();
const { getDashboardSummary } = require('../controllers/dashboardController');
const verificationGuard = require('../middleware/auth');

router.get('/summary', verificationGuard, getDashboardSummary);

module.exports = router;