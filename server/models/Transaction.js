const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Accounting record descriptor entry mapping title required'],
    trim: true
  },
  amount: {
    type: Number,
    required: [true, 'Precise transaction ledger balance calculation value required']
  },
  type: {
    type: String,
    enum: ['income', 'expense'],
    required: [true, 'Ledger transaction type classification target required']
  },
  category: {
    type: String,
    required: [true, 'Analytical categorization bucket structural parameter required'],
    enum: ['Food', 'Rent', 'Travel', 'Shopping', 'Bills', 'Education', 'Salary', 'Freelance', 'Other']
  },
  date: {
    type: Date,
    required: [true, 'Historical timing log record placement constraint date required']
  },
  description: {
    type: String,
    trim: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', TransactionSchema);