const expenseService = require("../services/expenseService");

const addExpense = async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    if (
      typeof title !== "string" ||
      title.trim() === "" ||
      typeof category !== "string" ||
      category.trim() === "" ||
      typeof date !== "string" ||
      date.trim() === ""
    ) {
      return res.status(400).json({
        message: "Title, category and date must be non-empty strings",
      });
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({
        message: "Amount must be a positive number",
      });
    }

    const savedExpense = await expenseService.addExpense(req.body);

    res.status(201).json(savedExpense);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAllExpenses = async (req, res) => {
  try {
    const { category } = req.query;

    const expenses = category
      ? await expenseService.getExpensesByCategory(category)
      : await expenseService.getAllExpenses();

    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getTotalExpenses = async (req, res) => {
  try {
    const { category } = req.query;
    const total = await expenseService.calculateTotalExpenses(category);

    const response = category ? { category, total } : { total };

    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const deleted = await expenseService.deleteExpense(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    return res.status(200).json({
      message: "Expense deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addExpense,
  getAllExpenses,
  getTotalExpenses,
  deleteExpense,
};
