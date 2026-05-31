const Transaction = require('../models/Transaction');

exports.createTransaction = async (req, res) => {
  try {
    const { title, amount, type, category, date, description } = req.body;
    const newRecord = new Transaction({ userId: req.user.id, title, amount, type, category, date, description });
    await newRecord.save();
    res.status(201).json(newRecord);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTransactions = async (req, res) => {
  try {
    const filterQuery = { userId: req.user.id };
    if (req.query.category) filterQuery.category = req.query.category;
    if (req.query.type) filterQuery.type = req.query.type;

    const activeLedgerRecords = await Transaction.find(filterQuery).sort({ date: -1 });
    res.json(activeLedgerRecords);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateTransaction = async (req, res) => {
  try {
    const targetedRecord = await Transaction.findOne({ _id: req.params.id, userId: req.user.id });
    if (!targetedRecord) return res.status(404).json({ message: 'Ledger log reference mapping search failed.' });

    const adjustedData = await Transaction.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(adjustedData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteTransaction = async (req, res) => {
  try {
    const targetedRecord = await Transaction.findOne({ _id: req.params.id, userId: req.user.id });
    if (!targetedRecord) return res.status(404).json({ message: 'Execution targeting failed. Transaction item missing.' });

    await Transaction.findByIdAndDelete(req.params.id);
    res.json({ message: 'Ledger item entry purged successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};