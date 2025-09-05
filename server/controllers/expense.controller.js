import Expense from "../models/expense.model.js";

// Get all expenses
export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add a new expense
export const addExpense = async (req, res) => {
   try {
    const { description, amount } = req.body;
    const expense = new Expense({ description, amount });
    await expense.save();
    res.status(201).json(expense);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};