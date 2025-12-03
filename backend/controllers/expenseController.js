const Expense = require("../models/Expense");

// Add Expense
exports.addExpense = async (req, res) => {
  const { amount, category, note } = req.body;
  try {
    const expense = await Expense.create({
      user: req.user._id,
      amount,
      category,
      note,
    });
    res.status(201).json(expense);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// List Expenses
exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user._id }).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Expense
exports.deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ message: "Expense not found" });
    if (expense.user.toString() !== req.user._id.toString())
      return res.status(401).json({ message: "Not authorized" });

    await expense.remove();
    res.json({ message: "Expense removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
