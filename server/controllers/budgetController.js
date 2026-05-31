const Budget = require('../models/Budget');

exports.configureBudget = async (req, res) => {
  try {
    const { category, limitAmount } = req.body;
    
    // Perform Upsert operation loop to balance record entries smoothly
    const budgetConfig = await Budget.findOneAndUpdate(
      { userId: req.user.id, category },
      { limitAmount },
      { new: true, upsert: true }
    );
    res.json(budgetConfig);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBudgets = async (req, res) => {
  try {
    const catalogRecords = await Budget.find({ userId: req.user.id });
    res.json(catalogRecords);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};