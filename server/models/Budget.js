const mongoose = require('mongoose');

const BudgetSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Food', 'Rent', 'Travel', 'Shopping', 'Bills', 'Education', 'Overall']
  },
  limitAmount: {
    type: Number,
    required: [true, 'Max capacity ceiling valuation boundary configuration metric required']
  }
}, { timestamps: true });

// Ensure a user can only create one budget record per individual operational category bucket
BudgetSchema.index({ userId: 1, category: 1 }, { unique: true });

module.exports = mongoose.model('Budget', BudgetSchema);