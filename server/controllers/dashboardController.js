const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');
const mongoose = require('mongoose');

exports.getDashboardSummary = async (req, res) => {
  try {
    const userObjectId = new mongoose.Types.ObjectId(req.user.id);

    // Dynamic Database Aggregation Runs
    const generalMetricsAggregation = await Transaction.aggregate([
      { $match: { userId: userObjectId } },
      {
        $group: {
          _id: null,
          totalIncome: { $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] } },
          totalExpenses: { $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] } }
        }
      }
    ]);

    const categoricalExpenseDistribution = await Transaction.aggregate([
      { $match: { userId: userObjectId, type: 'expense' } },
      { $group: { _id: '$category', totalSpent: { $sum: '$amount' } } },
      { $sort: { totalSpent: -1 } }
    ]);

    const userBudgetLimitRecords = await Budget.find({ userId: req.user.id });

    const computedSummary = generalMetricsAggregation[0] || { totalIncome: 0, totalExpenses: 0 };
    
    res.json({
      balanceSummary: {
        income: computedSummary.totalIncome,
        expenses: computedSummary.totalExpenses,
        netSavings: computedSummary.totalIncome - computedSummary.totalExpenses
      },
      categoricalDistribution: categoricalExpenseDistribution.map(item => ({
        category: item._id,
        amount: item.totalSpent
      })),
      budgets: userBudgetLimitRecords
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};