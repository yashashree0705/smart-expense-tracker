const express = require('express');
const router = express.Router();
const { configureBudget, getBudgets } = require('../controllers/budgetController');
const authGuard = require('../middleware/auth');

router.use(authGuard);

router.post('/', configureBudget);
router.get('/', getBudgets);

module.exports = router;